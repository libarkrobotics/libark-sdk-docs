# 整机 HW1 与生命周期

同时使用多个组件时创建一个 `HW1()`。使用它访问组件，不再为同一设备独立创建重复对象。升降机构必须在机械最低位置启动。

## 连接与状态

```python
from libark.robot.hw1 import HW1

with HW1() as robot:
    print(robot.get_state())
```

| 调用形式 | 含义 / 返回值 |
|---|---|
| `HW1()` | 完整机器人；`.dual_arm.left` / `.dual_arm.right` / `.chassis` / `.lift` / `.power` 为组件 |
| `Arm("left")` / `Arm("right")` | 独立单臂 |
| `DualArm()` | 独立双臂，`.left` / `.right` 与 `Arm` 接口相同 |
| `Chassis()` / `Lift()` | 独立底盘 / 升降 |
| `Power()` | 独立只读电量模块 |
| `RemoteControl()` / `IMU()` | 独立遥控器输入 / 惯性测量；不属于 `HW1()` |
| `Camera("head")` / `Cameras()` | 独立单路 / 三路相机；不属于 `HW1()`，见[相机 API](camera.md) |
| `connect()` | 仅连接设备并接入反馈，不使能、不自动定位或发送运动目标；返回 `None`，可用 `with` 自动调用 |
| `enable()` / `disable()` | 使能 / 失能；返回 `None` |
| `stop()` | 取消旧运动；臂/升降位置保持、底盘减速至零速，不主动失能；返回 `None` |
| `estop()` | 锁存软件急停并尝试失能；返回 `None`，不受普通运动排队限制 |
| `reset_estop()` | 仅复位软件锁存；返回 `None`，不使能、不恢复旧任务 |
| `estopped` / `stop_error` | 软件急停状态 / 停止错误（正常为 `None`）；不是硬件安全证明 |
| `disconnect()` | 机械臂直接释放；底盘对反馈显示使能的轮电机请求停车或零速，已接管的升降先停止；随后释放连接，不自动失能；返回 `None` |
| `connected` | SDK 是否已连接；双臂表示至少一侧连接，整机要求左右臂、底盘、升降和 Power 全部连接 |
| `get_state()` | 返回对应组件的状态快照，缺失的反馈为 `None` |

其中使能、停止、急停和复位只适用于运动组件；`Power`、`RemoteControl`、`IMU` 和相机仅使用连接、
断开、状态读取和 `connected`。

`connected` 表示 SDK 连接状态，不保证所有设备持续在线或反馈新鲜。

机械臂退出 `with` 不自动停止，运动结束或异常处理时按需显式调用 `stop()`；断开后 SDK 不再持续保持。底盘和升降按上表处理。需要失能时，在退出前显式调用 `disable()`。
整机及运动组件退出后创建新实例重连；相机支持断开后显式重连，见[相机 API](camera.md)。整机连接失败会释放已连接部件与连接资源，不锁存急停；使能失败会触发整机急停。整机不是全身协同轨迹控制器。

## 整机状态

`get_state()` 返回 `HW1State`，包含 `model`、`name`、`timestamp_ns`、`dual_arm`、`chassis`、`lift` 和 `power`；未连接组件为 `None`。`timestamp_ns` 使用单调时钟纳秒，不是日历时间。

整机代码示例见 [整机状态](../examples/07_hw1_state.md)。停止和急停的区别见 [停止与恢复](../getting-started/stopping.md)。
