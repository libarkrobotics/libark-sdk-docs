# SDK API

通过 `libark.robot.hw1` 及其组件模块使用 SDK。设备使用交付默认配置；运动前须连接、使能并确认反馈有效。

## 按组件查找

| 组件 | 用途 |
|---|---|
| [整机 HW1](api/hw1.md) | 一次连接整机并访问各组件 |
| [单臂与双臂](api/arms.md) | 七关节运动、双臂运动与状态 |
| [夹爪](api/gripper.md) | 毫米开口与力矩上限 |
| [升降](api/lift.md) | 高度目标、等待与保持 |
| [底盘](api/chassis.md) | 速度、相对位移与里程计状态 |
| [电量](api/power.md) | 电量、电压与报警 |
| [遥控器](api/remote.md) | 只读摇杆及 16 路输入 |
| [IMU 惯性测量](#imu-惯性测量) | 独立读取加速度、角速度、欧拉角和四元数 |
| [相机](api/camera.md) | 头部、左手、右手图像获取 |

## 导入

```python
from libark.robot.hw1 import HW1, HW1State
from libark.robot.hw1.arm import (
    Arm, ArmState, DualArm, DualArmState, JOINT_NAMES, ARM_JOINT_NAMES, CartesianPose,
    ArmMotion, ArmMotionError, ArmMotionCancelled, ArmMotionTimeout,
)
from libark.robot.hw1.chassis import (
    Chassis, ChassisState, ChassisPose, ChassisTwist,
    ChassisMotion, ChassisMotionError, ChassisMotionCancelled, ChassisMotionTimeout,
)
from libark.robot.hw1.lift import (
    Lift, LiftState, LiftMotion, LiftMotionError, LiftMotionCancelled, LiftMotionTimeout,
)
from libark.robot.hw1.power import Power, PowerState
from libark.robot.hw1.remote import RemoteControl, RemoteState
from libark.robot.hw1.camera import Camera, Cameras, CameraFrame, CameraState
from libark.robot.hw1.imu import IMU
```

## 任务与进阶接口

非阻塞运动的完成、失败和取消见 [运动任务](advanced/tasks.md)。末端运动、轨迹规划和周期接口见 [进阶控制](advanced.md)。

## IMU 惯性测量

```python
from libark.robot.hw1.imu import IMU

with IMU() as imu:
    state = imu.get_state()
    if state.online and state.acceleration is not None:
        print(state.acceleration)  # X、Y、Z，m/s²，包含重力
```

`IMU` 可独立读取，不包含在 `HW1` 的连接与状态中。构造不连接设备；`connect()` 或进入
上下文时等待首个有效测量，`disconnect()` 或退出上下文时释放连接。`get_state()` 立即
返回不可变快照，不等待新数据。该组件只有读取功能，没有使能、停止或急停操作。

| 状态字段 | 含义与单位 |
| --- | --- |
| `acceleration` | X、Y、Z 加速度，m/s²，包含重力 |
| `angular_velocity` | X、Y、Z 角速度，rad/s |
| `euler` | roll、pitch、yaw，rad，ZYX 内旋 |
| `quaternion` | W、X、Y、Z 四元数，无量纲 |
| `online` / `fault` | 至少一类测量新鲜时在线；故障或全部测量过期时提供原因 |
| `timestamp_ns` | 主机单调时钟的快照生成时间，ns |
| `*_timestamp_ns` | 对应测量最近的主机接收时间，ns；未收到时为 `None` |

数据使用设备输出坐标，不自动变换至机器人坐标系；各类数据分别接收，不保证同步。
未收到或超过 0.5 秒未更新的测量为 `None`，过期后仍保留最近接收时间。即使 `online`
为真，也需要检查所用字段。六轴 IMU 的偏航会漂移，SDK 不提供绝对航向或去重力加速度。

未连接就读取会抛出 `RuntimeError`；连接后 2 秒内没有合法测量会抛出 `TimeoutError`，
首次通信异常会抛出 `RuntimeError`，启动失败会释放连接。运行时通信故障通过 `fault`
报告，测量返回 `None`；连接不会自动恢复，可断开后显式重连。异常初始化或持续无数据时，
请联系技术支持。硬件验证范围见[版本使用限制](version.md)。
