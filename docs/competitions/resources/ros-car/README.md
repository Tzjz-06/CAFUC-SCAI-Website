# ROS 视觉巡线与机械臂抓取小车

基于 ROS1 的竞赛小车完整方案：小车沿黑色双边线自主巡线行驶，在指定里程点停车，通过深度相机识别 AprilTag 标签定位小物块，由 Mirobot 六轴机械臂 + 气泵吸盘完成抓取与放置，随后恢复巡线直至完成加速冲线。

## 📁 目录结构

```text
ROS小车项目/
├── README.md                     # 本文档
├── docs/
│   ├── line-tracking.md        # 视觉巡双线模块详细分析
│   └── grab-module.md        # 视觉抓取模块详细分析
└── src/
    ├── xunxian.py                # 巡线 v1：面积差 + 增量式 PID + 里程触发加速
    ├── xunxian2.py               # 巡线 v2：列投影扫线 + PD + 丢线恢复状态机
    ├── xunxian3.py               # 巡线 v3（比赛版 spc1）：v2 + pause/resume 服务
    ├── 巡线函数.cpp               # C++ 逐行扫线参考实现（Otsu + 中线外扫）
    ├── zhuaqu.py                 # 抓取合并版：tag_1/2/3 依次抓取放置
    ├── zhuaqu1.py                # 抓取 tag_1（独立脚本，被编排器调用）
    ├── zhuaqu2.py                # 抓取 tag_2
    ├── zhuaqu3.py                # 抓取 tag_3
    ├── zhuaqu_ce.py              # 抓取测试脚本（tag_0，早期验证版）
    ├── fangzhi3.py               # 固定关节角"取-放"脚本（无视觉）
    └── zhenghe.py                # 任务编排器：launch 拉起 + 里程碑状态机 + 停-看-抓
```

## 🚗 项目简介

| 模块 | 说明 |
| --- | --- |
| **视觉巡双线（xunxian）** | USB 摄像头图像 → HSV 阈值提取黑线 → 底部 ROI 列投影定位左右边线 → PD/PID 控制发布 `/cmd_vel`；支持单边推断、丢线"停-转-爬"恢复、里程触发直线加速 |
| **视觉抓取（zhuaqu）** | Astra Pro 深度相机 + apriltag_ros 检测 Tag 码 → TF 变换（手眼标定外参）到机械臂 base 系 → MoveIt 规划 → 气泵吸取 → 定点放置 |
| **任务编排（zhenghe）** | 一键拉起全部 launch，按累计里程执行"巡线 → 停车识别 → 抓取 → 放置 → 加速冲线"完整比赛流程 |

## 🏗️ 系统架构

整体数据流：底盘里程计与摄像头图像作为输入，巡线节点闭环控制底盘；编排器按里程碑暂停巡线、调用抓取/放置脚本；抓取脚本经 TF + MoveIt 驱动机械臂。

```mermaid
flowchart TB
    subgraph 传感器
        UCAM[usb_cam 前视摄像头]
        ASTRA[astra_camera 深度相机]
        ODOM[底盘编码器 + robot_pose_ekf]
    end

    subgraph 巡线子系统
        SPC1["spc1 巡线节点 (xunxian3.py)<br/>HSV 分割 + 列投影扫线 + PD"]
    end

    subgraph 抓取子系统
        APR[apriltag_ros 连续检测]
        HE[easy_handeye 手眼外参发布]
        TFT((TF 树))
        ZQ["zhuaquN.py 抓取脚本<br/>TF 定位 + MoveIt 规划"]
        MG[move_group]
        ARM[Mirobot 机械臂 + 气泵]
    end

    ORCH["zhenghe.py 任务编排器<br/>OdomMeter 里程碑状态机"]

    UCAM -->|/usb_cam/image_raw| SPC1
    ODOM -->|/odom| ORCH
    SPC1 -->|/cmd_vel| BASE[底盘]
    ORCH -->|"/spc1/pause /spc1/resume"| SPC1
    ORCH -.->|覆盖 /cmd_vel| BASE
    ORCH -->|子进程 + 15s 时间窗| ZQ
    ASTRA --> APR
    APR -->|tag_N 坐标系| TFT
    HE -->|base→camera 外参| TFT
    APR -->|/tag_detections| ORCH
    TFT --> ZQ
    ZQ --> MG --> ARM
    ZQ -->|switch_pump_status| ARM
```

文字描述：
1. **感知层**：`usb_cam` 提供巡线图像；`astra_camera` + `apriltag_ros` 提供 Tag 检测并挂到 TF 树；`robot_pose_ekf` 融合输出 `/odom`。
2. **控制层**：`spc1` 巡线节点是常驻运动源；`zhenghe.py` 编排器按累计里程在关键点暂停巡线并接管底盘。
3. **操作层**：抓取脚本查询 `camera → tag_N` TF，经 `easy_handeye` 外参转换到 `base` 系，由 MoveIt 规划执行，气泵服务完成吸放。

## 🔧 环境依赖

| 类别 | 依赖 |
| --- | --- |
| 系统 | Ubuntu 18.04 + ROS Melodic（Python 2）/ Ubuntu 20.04 + Noetic（需少量 print 语法适配） |
| ROS 功能包 | `usb_cam`、`astra_camera`、`apriltag_ros`、`easy_handeye`、`robot_pose_ekf`、`moveit`、`mirobot_moveit_config`、`mirobot_urdf_2`（含 `mirobotPump` 服务定义）、`xpkg_bringup`（底盘驱动） |
| Python 库 | `rospy`、`opencv-python (cv2)`、`cv_bridge`、`numpy`、`transforms3d`、`moveit_commander`、`tf` / `tf2_ros` |
| 硬件 | 差速底盘（EAI 系列）、USB 前视摄像头、奥比中光 Astra Pro 深度相机、Mirobot 六轴机械臂 + 气泵吸盘 |

安装示例（Melodic）：

```bash
sudo apt install ros-melodic-usb-cam ros-melodic-apriltag-ros \
    ros-melodic-moveit ros-melodic-robot-pose-ekf ros-melodic-cv-bridge
pip install transforms3d numpy
# easy_handeye 源码安装
cd ~/catkin_ws/src && git clone https://github.com/IFL-CAMP/easy_handeye
```

## ⚙️ 安装与编译

```bash
# 1. 将功能包放入工作空间
mkdir -p ~/robocom_ws/src && cd ~/robocom_ws/src
# 复制本项目脚本及依赖功能包（mirobot_urdf_2、mirobot_moveit_config 等）

# 2. 编译
cd ~/robocom_ws
catkin_make
source devel/setup.bash

# 3. 赋予脚本执行权限
chmod +x src/*.py
```

> 注意：`zhenghe.py` 中的脚本路径为绝对路径（`/home/eaibot/...`），部署时需按实际路径修改 `SPC1_PATH`、`ZHUAQU1~3_PATH`、`FANGZHI1~3_PATH`。

## 🚀 运行方法

### 方式一：一键运行完整比赛流程（推荐）

```bash
python zhenghe.py
```

编排器将自动：拉起 7 个 launch → 延时 7 s 启动巡线 → 按里程碑执行"停-看-抓"“放置”“暂停”→ 23.90 m 后加速 2.5 m → 续巡 15 s 结束。

### 方式二：单独运行巡线

```bash
roslaunch xpkg_bringup bringup_basic_ctrl.launch   # 底盘
roslaunch usb_cam usb_cam-test.launch              # 相机
python xunxian3.py                                  # 巡线（spc1，可 pause/resume）
# 或调试用带可视化窗口的版本
python xunxian2.py

# 暂停 / 恢复
rosservice call /spc1/pause
rosservice call /spc1/resume
```

### 方式三：单独运行抓取

```bash
roslaunch mirobot_moveit_config mirobot.launch          # MoveIt
roslaunch astra_camera astrapro_FHD.launch              # 深度相机
roslaunch apriltag_ros continuous_detection.launch      # Tag 检测
roslaunch easy_handeye publish.launch eye_on_hand:=false # 手眼外参
python zhuaqu.py        # 依次抓取 tag_1/2/3
# 或单个：python zhuaqu1.py
```

## 📋 主要参数说明

### 巡线（rosparam 私有参数，运行时可覆盖）

| 参数 | 默认 | 含义 |
| --- | --- | --- |
| `~steering_kp` / `~steering_kd` | 0.9 / 0.15 | 转向 PD 系数 |
| `~base_speed` / `~fast_speed` / `~slow_speed` | 0.25 / 0.30 / 0.12 | 直道/弯道/单边速度 (m/s) |
| `~max_yaw` | 1.2 | 角速度限幅 (rad/s) |
| `~min_col_pixels_ratio` | 0.15 | 列投影判线阈值 |
| `~reacq_duration` / `~reacq_creep_speed` | 1.0 / 0.10 | 丢线重定向时长 (s) / 爬行找线速度 (m/s) |
| `~accel_trigger_dist` / `~accel_speed` / `~accel_duration` | 23.1 / 0.6 / 2.5 | 里程触发加速（v1/v2） |

覆盖示例：`python xunxian3.py _base_speed:=0.2 _steering_kp:=0.8`

### 编排器（zhenghe.py 顶部常量）

| 常量 | 默认 | 含义 |
| --- | --- | --- |
| `TASK_WINDOW_S` | 15.0 | 抓取/放置统一时间窗 (s)，超时强杀脚本 |
| `PAUSE_SEC` | 4.0 | 里程碑短暂停时长 (s) |
| `milestones` 表 | — | 各动作触发里程 (m)，按赛道实测标定 |
| `~tag_roi/*` | 不启用 | Tag 检测像素 ROI（u/v 范围）与角度/距离 ROI（yaw/z），过滤误检 |

### 抓取（脚本内硬编码）

- 贴近微调量（如 `x-0.085, y-0.008, z+0.002`）与放置关节角 `place_joint_deg`：随手眼标定结果和场地布置重新标定；
- 气泵服务名 `switch_pump_status`，坐标系名 `camera_rgb_optical_frame` / `base` / `tag_N`。

## ⚠️ 注意事项

1. **手眼标定是抓取精度的前提**：更换相机/机械臂安装位置后必须用 `easy_handeye` 重新标定（eye-to-hand），并确认 `publish.launch` 发布的外参正确。
2. **HSV 阈值与场地光照强相关**：黑线上限 `V<=80`（v1 为 60）及干扰色区间需要到场后用 `Mask` 窗口实测微调。
3. **里程碑数值与赛道绑定**：`milestones` 中的里程（2.80 / 6.40 / 23.90 m 等）按实际赛道测量修改；里程计打滑会造成偏差，`max_step_m` 仅能防跳变不能防累积误差。
4. **Python 2 语法**：`zhuaqu_ce.py`、`zhuaqu1/2/3.py` 含 `print xxx` 语句，仅可在 Python 2（Melodic）下运行；Noetic 需改为 `print(xxx)`。
5. **调试窗口**：`xunxian.py`/`xunxian2.py` 使用 `cv2.imshow`，无显示环境（SSH）运行会报错，比赛版 `xunxian3.py` 已注释可视化。
6. **抓取时间窗**：编排器对每个抓取脚本强制 15 s 窗口，调整机械臂速度缩放时注意流程能否在窗口内完成。
7. **坐标系命名**：MoveIt 规划参考系为 `base`，若 URDF 中根链接名不同（如 `base_link`）需同步修改脚本。

## 📚 详细技术文档

- [巡线模块技术总结](line-tracking.md) —— 三个版本算法演进、扫线函数、控制分支、状态机
- [抓取模块技术总结](grab-module.md) —— TF 姿态修正、手眼标定、抓放流程、编排器要点
