# 视觉巡双线模块（xunxian）技术总结

> 涉及文件：`xunxian.py`、`xunxian2.py`、`xunxian3.py`、`巡线函数.cpp`

---

## 1. 模块功能概述

本模块基于单目 USB 摄像头实现小车沿**黑色双边线**的自主巡线行驶。摄像头图像经 HSV 阈值分割提取赛道边线，在图像底部 ROI 内定位左右两条线，计算车道中心与图像中心的偏差，通过 PID / PD 控制器将偏差映射为角速度指令，持续发布 `/cmd_vel` 驱动底盘。同时订阅里程计 `/odom` 累计行驶里程，在指定里程处触发"直线加速"等特殊任务。

模块共有三个迭代版本，功能逐步增强：

| 版本 | 核心思路 | 特色功能 |
| --- | --- | --- |
| `xunxian.py` | 左右半区**面积差** + 增量式 PID | 里程计累计触发直线加速任务 |
| `xunxian2.py` | **列投影中线外扫**定位左右线 + PD + EMA 平滑 | 车道宽度自估计、单边推断、丢线"停-转-爬"恢复状态机 |
| `xunxian3.py`（比赛版，节点名 `spc1`） | 同 xunxian2 的扫线控制 | 新增 `~pause` / `~resume` **Trigger 服务**，供任务编排器（`zhenghe.py`）暂停/恢复巡线 |
| `巡线函数.cpp` | C++ 版逐行扫线参考实现 | Otsu 二值化 + 从中线向两侧逐行搜边，输出左右/中线点列 |

## 2. 核心算法与技术栈

- **ROS1（rospy）**：节点、话题、服务、参数服务器
- **OpenCV + cv_bridge**：`Image` 消息 ↔ `cv2` 图像转换、HSV 阈值分割（`cv2.inRange`）、形态学开闭运算去噪、图像矩（`cv2.moments`）求质心、可视化调试窗口
- **NumPy**：列投影统计（`np.sum(roi_bool, axis=0)`）、阈值筛列（`np.where`）
- **控制算法**：
  - v1：增量式 PID（Kp/Ki/Kd 作用于左右面积归一化差值）
  - v2/v3：PD 控制 + 一阶低通（EMA）平滑角速度、误差自适应线速度
- **里程计处理**：相邻帧步长累加得到单调递增的累计里程，带 `max_step_m` 跳变保护

## 3. 关键节点与话题

| 节点 | 订阅 | 发布 | 服务 |
| --- | --- | --- | --- |
| `opencv`（xunxian.py / xunxian2.py） | `/usb_cam/image_raw`（sensor_msgs/Image）<br/>`/odom`（nav_msgs/Odometry） | `/cmd_vel`（geometry_msgs/Twist） | — |
| `spc1`（xunxian3.py） | `/usb_cam/image_raw` | `/cmd_vel` | `/spc1/pause`、`/spc1/resume`（std_srvs/Trigger） |

## 4. 核心代码逻辑流程

### 4.1 图像预处理（三个版本共用套路）

```python
hsv = cv2.cvtColor(image, cv2.COLOR_BGR2HSV)
mask_black  = cv2.inRange(hsv, (0, 0, 0), (255, 255, 80))   # 黑线阈值
mask_interf = cv2.inRange(hsv, (0, 255, 96), (60, 210, 244)) # 干扰色剔除
mask = cv2.subtract(mask_black, mask_interf)
# v2/v3 追加形态学净化
kernel = cv2.getStructuringElement(cv2.MORPH_RECT, (5, 5))
mask = cv2.morphologyEx(mask, cv2.MORPH_OPEN,  kernel)
mask = cv2.morphologyEx(mask, cv2.MORPH_CLOSE, kernel)
```

ROI 取图像下部窄带：`roi_top = 4*h//6`，高度 66 像素。

### 4.2 v1：面积差 + 增量式 PID（`xunxian.py`）

1. ROI 以图像中线分为左右半区，分别求图像矩 `m00`（面积）与质心；
2. 归一化面积差 `normalized_diff = (right_area - left_area) / total_area`；
3. 增量式 PID：

```python
IncrementalValue = Kp*(Error - LastError) + Ki*Error \
                 + Kd*(Error - 2*LastError + LastLastError)
self.PIDOutput += IncrementalValue
self.twist.angular.z = self.PIDOutput / 8
```

4. 分支处理：双线→PID 巡线（前 200 帧 0.20 m/s 起步，之后 0.28 m/s）；单线→固定角速度转向找线（随丢失帧数递增，上限 0.8 rad/s）；无线→按丢线时长分档给速。

### 4.3 v2/v3：列投影扫线 + PD（`_scan_edges_center_out`）

核心函数：在 ROI 内做**列投影**，从图像中线向两侧找"最靠近中线"的满足阈值的列：

```python
col_sums = np.sum(roi_bool, axis=0)                 # 每列黑色像素数
thresh   = max(1, int(min_col_pixels_ratio * roi_h)) # 列判线阈值（默认 15% ROI 高）
left_idx  = 左半区中最后一个 col_sums >= thresh 的列  # 最靠近中线
right_idx = 右半区中第一个 col_sums >= thresh 的列
```

控制分支：

- **双线可见**：车道宽度 EMA 更新 `lane_width_est = 0.8*old + 0.2*width`；中心误差 `err = (center_x - mid_col)/mid_col`；PD 输出取反（右偏→右转为负）后 EMA 平滑、±`max_yaw` 限幅；误差越小线速度越接近 `fast_speed`。
- **仅单线**：用 `lane_width_est` 推断缺失侧位置合成虚拟中心，再叠加 0.25 rad/s 的"找线偏置"。
- **完全丢线（恢复状态机）**：前 `reacq_duration`(1s) 停车原地转向，角速度从 `reacq_w_fast`(1.0) 线性衰减到 `reacq_w_slow`(0.2)，方向沿用最近一次可信转向；随后以 `reacq_creep_speed`(0.10 m/s) 慢速爬行找线。

### 4.4 里程触发任务状态机（v1/v2）

```text
line_following --(cum_dist >= accel_trigger_dist)--> doing_task
doing_task --(elapsed >= accel_duration)--> line_following (task_already_triggered=True，只触发一次)
```

`doing_task` 期间图像回调直接发布 `(accel_speed, 0)` 直行，跳过巡线控制。

### 4.5 C++ 参考实现（`巡线函数.cpp`）

`void track(Mat &img, bool show)`：灰度化 → Otsu 自适应二值化 → 自底向上逐行、从上一行中点向左右两侧搜索"白→黑"跳变作为边线点（带丢线计数），逐行更新中点 `mid=(left+right)/2` 形成中线点列；`white&lt;50 && y&lt;220` 时动态截止。适用于 320×240 分辨率。

## 5. 参数配置说明（rosparam，均为私有参数 `~`）

| 参数 | 默认值 | 说明 |
| --- | --- | --- |
| `~accel_trigger_dist` | 23.1 | 触发直线加速的累计里程 (m)（v1/v2） |
| `~accel_speed` / `~accel_duration` | 0.6 / 2.5 | 加速段速度 (m/s) / 持续时间 (s) |
| `~max_step_m` | 0.5 | 里程计单步跳变保护阈值 (m) |
| `~min_col_pixels_ratio` | 0.15 | 列投影判线阈值（占 ROI 高度比例） |
| `~steering_kp` / `~steering_kd` | 0.9 / 0.15 | 转向 PD 系数 |
| `~yaw_ema_alpha` | 0.35 | 角速度一阶低通系数 |
| `~max_yaw` | 1.2 | 角速度限幅 (rad/s) |
| `~base_speed` / `~fast_speed` / `~slow_speed` | 0.25 / 0.30 / 0.12 | 速度策略三档 (m/s) |
| `~speed_ema_alpha` | 0.3 | 线速度平滑系数 |
| `~reacq_duration` | 1.0 | 丢线后"停车重定向"时长 (s) |
| `~reacq_w_fast` / `~reacq_w_slow` | 1.0 / 0.2 | 重定向起始/结束角速度 (rad/s) |
| `~reacq_creep_speed` | 0.10 | 爬行找线速度 (m/s) |

## 6. 模块间依赖与数据流向

```mermaid
flowchart LR
    CAM[usb_cam 驱动] -- /usb_cam/image_raw --> X[巡线节点 spc1]
    ODOM[底盘驱动/robot_pose_ekf] -- /odom --> X
    X -- /cmd_vel --> BASE[底盘运动控制]
    ORCH[zhenghe.py 任务编排器] -- "/spc1/pause | /spc1/resume (Trigger)" --> X
    ORCH -. 覆盖发布 /cmd_vel .-> BASE
```

- 巡线节点是**唯一常驻**的运动控制源；任务编排器在抓取/放置等窗口期通过 `pause` 服务令其保持零速，并临时接管 `/cmd_vel`。
- 依赖上游 launch：`usb_cam`（相机）、`xpkg_bringup`（底盘）、`robot_pose_ekf`（里程融合）。
