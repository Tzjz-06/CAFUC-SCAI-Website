# 视觉抓取模块（zhuaqu）技术总结

> 涉及文件：`zhuaqu.py`（三 tag 合并版）、`zhuaqu1.py` / `zhuaqu2.py` / `zhuaqu3.py`（单 tag 版）、`zhuaqu_ce.py`（测试版）、`fangzhi3.py`（纯放置脚本）

---

## 1. 模块功能概述

本模块基于 **RGB-D 深度相机（奥比中光 Astra Pro）+ AprilTag 视觉标签 + MoveIt 运动规划**，实现 Mirobot 六轴机械臂对贴有 Tag 码的小物块的定位、吸取与放置：

1. `apriltag_ros` 持续检测相机图像中的 Tag 码，并将 `tag_N` 坐标系发布到 TF 树；
2. 抓取脚本通过 `tf.TransformListener` 查询 `camera_rgb_optical_frame → tag_N` 的位姿，经 180° 绕 X 轴姿态修正后，借助 `easy_handeye` 发布的**手眼标定外参**将目标位姿变换到机械臂 `base` 坐标系；
3. 使用 `moveit_commander` 驱动机械臂到目标位姿（含贴近微调、回退），调用气泵服务 `switch_pump_status` 吸取物块；
4. 抬升 → 回 home → 到放置关节位 → 末端 J6 旋转 90° → 关泵放下 → 回 home。

`zhuaqu1/2/3.py` 分别对应 `tag_1/2/3` 三个物块（放置位关节角不同）；`zhuaqu.py` 是把三段任务合并成循环的重构版；`fangzhi3.py` 不依赖视觉，直接按固定关节角完成"取-放"（用于放置环节）。

## 2. 核心算法与技术栈

- **AprilTag 检测**：`apriltag_ros` continuous_detection，输出 `/tag_detections` 与 TF 变换
- **TF 坐标变换**：`tf.TransformListener.lookupTransform` / `transformPose`，`tf.TransformBroadcaster` 广播修正后的 `t2` 坐标系
- **姿态修正**：`transforms3d` 四元数/欧拉角/旋转矩阵互转——Tag 姿态右乘 `Rx(180°)`，使末端 Z 轴朝向与吸盘垂直向下抓取姿态一致：

```python
m1   = tfs.euler.euler2mat(math.radians(180), 0, 0)      # Rx(180°)
m2   = tfs.quaternions.quat2mat([w, x, y, z])            # tag 原始姿态
rot2 = tfs.quaternions.mat2quat(np.dot(m2, m1)[0:3, 0:3])
```

- **手眼标定**：`easy_handeye`（eye-to-hand，`eye_on_hand:=false`）提供 `base ← camera` 静态外参，是相机系→基座系变换成立的前提
- **运动规划**：`moveit_commander.MoveGroupCommander('manipulator')`，位姿目标（`set_pose_target`）与关节目标（`set_joint_value_target`）混合使用
- **末端执行器**：气泵吸盘，通过自定义服务 `mirobot_urdf_2/mirobotPump` 开关

## 3. 关键节点与话题/服务

| 节点 | 类型 | 交互 |
| --- | --- | --- |
| `zhuaqu_merged`（zhuaqu.py）/ `pointcloud_tf`（zhuaqu1/2/3.py） | 抓取执行 | TF 查询：`camera_rgb_optical_frame → tag_N`、`base → camera_rgb_optical_frame`；TF 广播：`t2`；服务调用：`switch_pump_status`（mirobotPump）；经 MoveIt 话题驱动机械臂 |
| `pick_place_A`（fangzhi3.py） | 固定位放置 | 仅 MoveIt + 气泵服务，无视觉 |
| `apriltag_ros`（外部） | 检测 | 订阅相机图像，发布 `/tag_detections` + TF `tag_N` |
| `move_group`（外部，mirobot_moveit_config） | 规划 | 提供 MoveIt 规划/执行接口 |

## 4. 核心代码逻辑流程

### 4.1 抓取全流程（`zhuaqu.py` 的 `grasp_and_place`）

```mermaid
flowchart TD
    A[TF 查询 camera→tag_N 位姿] --> B[姿态右乘 Rx 180° 修正并广播 t2]
    B --> C[transformPose 转到 base 系]
    C --> D["贴近微调：x-0.085, y-0.008, z+0.002<br/>set_pose_target + go"]
    D --> E[轻微回退 x+0.0082]
    E --> F[调用 switch_pump_status True 开泵吸取]
    F --> G[z+0.05 轻抬避碰]
    G --> H[关节目标回 home 000000]
    H --> I[到放置前位 place_joint_deg]
    I --> J[J6 再旋转 -90° 归一化]
    J --> K[关泵放下 → 回 home]
```

### 4.2 关键函数说明

| 函数 | 说明 |
| --- | --- |
| `wait_for_tag_pose(listener, camera_frame, tag_frame)` | 循环等待 TF 可用，返回相机系下 tag 的 `PoseStamped` 及修正后的 `t2` 变换（失败自动重试） |
| `to_base(listener, pose_in_cam, t2)` | 将相机系位姿经手眼外参变换到 `base` 系 |
| `grasp_and_place(arm, listener, tag_frame, place_joint_deg)` | 完整"抓-放"单元流程（见上图） |
| `normalize_angle(a)` | `atan2(sin, cos)` 角度归一化到 [-π, π] |
| `go_joint / go_pose / with_delta`（fangzhi3.py） | 关节/位姿运动与相对位移的封装 |

### 4.3 三个物块的差异参数

| 脚本 | Tag | 放置位关节角 (deg) | 贴近微调 (m) |
| --- | --- | --- | --- |
| zhuaqu1.py | tag_1 | `[-11, 21, 24, 0, -45, 11]` | x-0.095, y-0.022, z-0.018 |
| zhuaqu2.py | tag_2 | `[6, 20, 25, 0, -45, -6]` | 同上 |
| zhuaqu3.py | tag_3 | `[21, 25, 18, 0, -43, -21]` | 同上 |
| zhuaqu.py（合并版） | tag_1→2→3 循环 | 同上三组 | x-0.085, y-0.008, z+0.002（统一） |

`fangzhi3.py`：取物位 `[21,25,18,0,-43,-21]` → 下探 2 cm → 开泵 → 上抬 15 cm → 放置位 `[0,60,-68,0,-69,0]` → 关泵 → home；速度/加速度缩放 0.3。

## 5. 参数配置说明

- 脚本内硬编码（需按实际标定结果调整）：
  - 坐标系名：`camera_rgb_optical_frame`、`base`、`tag_0~tag_3`
  - 贴近抓取微调量、回退量、抬升高度（0.05 m）
  - 放置关节角 `place_joint_deg`、末端旋转关节索引 `idx=5`（J6）
- 依赖的外部 launch 参数：
  - `easy_handeye publish.launch eye_on_hand:=false`（手眼外参发布）
  - `apriltag_ros continuous_detection.launch`（tag 尺寸、family 在其 config 中配置）
  - `mirobot_moveit_config mirobot.launch`（规划组 `manipulator`）

## 6. 模块间依赖与数据流向

```mermaid
flowchart LR
    ASTRA[astra_camera 深度相机] -- 图像 --> APR[apriltag_ros]
    APR -- "TF: tag_N" --> TFT[TF 树]
    HE[easy_handeye publish] -- "TF: base→camera" --> TFT
    TFT -- lookupTransform --> Z[zhuaqu 抓取节点]
    Z -- set_pose_target --> MG[move_group MoveIt]
    MG -- 轨迹执行 --> ARM[Mirobot 机械臂]
    Z -- switch_pump_status --> PUMP[气泵]
    ORCH[zhenghe.py 编排器] -- 子进程调用 15s 时间窗 --> Z
```

- 抓取脚本被 `zhenghe.py` 以**子进程 + 15 秒时间窗**方式调用：巡线暂停 → 识别 tag → 命中则运行对应 `zhuaquN.py`，超时强杀（SIGINT→SIGTERM→SIGKILL 逐级升级），保证比赛节奏。
- 抓取正确性强依赖：手眼标定精度、Tag 检测稳定性（`zhenghe.py` 提供像素 ROI 与角度/距离 ROI 双重过滤）。

## 7. 任务编排器（zhenghe.py）要点

虽以整合脚本存在，但它是两模块的"总指挥"（节点名 `mission_orchestrator`）：

- 用 `roslaunch` API 一次性拉起 7 个 launch（底盘、usb_cam、MoveIt、Astra、apriltag、easy_handeye、EKF）；
- `OdomMeter` 线程安全累计里程，按**里程碑表**依次执行：`2.80 m` 处进入"停-看-抓"流程（识别 tag_0 → 三轮：前进 3 cm → 0.8 s 检测窗识别 tag1/2/3 → 命中即 15 s 抓取窗）；`6.40/7.00/7.60 m` 处执行三次放置脚本；其余里程碑做 4 s 短暂停；
- 终段：巡线至 23.90 m → 覆盖加速 2.5 m（0.6 m/s）→ 续巡 15 s 结束；
- `AprilTagWatcher` 用 `rospy.AnyMsg` 兼容 `apriltag_msgs`/`apriltag_ros` 两种消息类型，支持像素 ROI（u/v 范围）与角度/距离 ROI（yaw/z 范围）过滤误检。
