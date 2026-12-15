# Libark SDK 文档与示例

[在线文档](https://docs.libark.cn/) · [HW1 快速开始](https://docs.libark.cn/hw1/quickstart.html) · [示例下载](https://docs.libark.cn/hw1/examples/)

当前提供 **HW1 Python SDK 0.6.8** 文档与示例。HW1 SDK 用于已完成交付配置的 HW1 轮式升降双臂机器人，支持整机、双臂、单臂、底盘、升降控制、只读电量状态、独立遥控器状态、惯性测量和相机图像。提供关节与末端运动、毫米夹爪控制，以及运动任务的等待和取消接口。

## 安装

使用设备配套的 Linux 环境和 CPython 3.10、3.12 或 3.14（常规 GIL 构建）。向技术支持获取与 Python 小版本、
系统和 CPU 架构匹配的 SDK wheel。下载后，在所需的 Python 环境中安装：

```bash
python -m pip install "/下载目录/实际安装包文件名.whl"
```

将示例路径替换为实际安装包的完整路径和文件名。本目录提供文档和示例，安装包单独提供。
安装要求与版本检查见[环境与安装](docs/hw1/getting-started/installation.md)。

首次安装依赖通常需要联网，部分依赖包含本地二进制组件；安装失败时请向技术支持提供 Python 版本、系统架构及完整错误信息。

## 第一次读取整机状态

安装包名称为 `libark_sdk`，代码入口为 `libark.robot.hw1`。运行前退出其他控制程序，确认升降机构在可靠支撑的机械最低位置启动，上行路径无阻碍。

```python
from libark.robot.hw1 import HW1

with HW1() as robot:
    print(robot.get_state())
```

进入 `with` 时连接设备，不自动使能。升降连接只接入反馈，不接管已有目标。连接成功时可能还没有完整反馈，缺失值为 `None`。运动前请检查所需反馈并显式调用 `enable()`。位置异常时停止操作并联系技术支持。

退出时机械臂只断开连接，需要停车时请在退出前显式调用 `stop()`。底盘会按控制状态和使能反馈请求停车或零速，已接管的升降会先停止。退出不会自动失能，详见[停止与急停恢复](docs/hw1/getting-started/stopping.md)。

## 阅读顺序

[文档首页](docs/index.md)提供 API、示例与问题处理入口。

1. [快速开始](docs/hw1/quickstart.md)：选择整机或组件、连接、状态和停止。
2. [基础 API](docs/hw1/api.md)：用户接口、参数、单位、返回值。
3. [进阶控制](docs/hw1/advanced.md)：MIT 周期控制、升降位置与角速度控制、末端笛卡尔运动和纯规划。
4. [问题处理](docs/hw1/troubleshooting.md)：异常、反馈缺失及支持信息。

## 示例

安装后在本目录运行，例如 `python hw1/01_connect_and_state.py`。每次只运行一个控制程序；运行运动示例前确认工作空间无障碍、人员远离运动区域，硬件急停可用。小幅目标和软件限位不代替碰撞检查。

| 文件 | 内容 |
|---|---|
| [01_connect_and_state.py](hw1/01_connect_and_state.py) | 单臂连接与状态，不主动使能 |
| [02_one_joint.py](hw1/02_one_joint.py) | 当前姿态附近单关节运动 |
| [03_dual_arm.py](hw1/03_dual_arm.py) | 双臂七关节短时周期保持 |
| [04_cartesian_move.py](hw1/04_cartesian_move.py) | 当前末端附近的直线阻塞运动 |
| [05_lift.py](hw1/05_lift.py) | 下降 0.2 m、速度比例与高度读取；运行前须有足够下降空间 |
| [06_chassis.py](hw1/06_chassis.py) | 短时低速运动与停车 |
| [07_hw1_state.py](hw1/07_hw1_state.py) | 整机与组件状态 |
| [08_gripper.py](hw1/08_gripper.py) | 毫米开口与力矩上限夹爪控制 |
| [09_chassis_position.py](hw1/09_chassis_position.py) | 相对位移、等待与取消 |
| [10_mit_control.py](hw1/10_mit_control.py) | MIT 周期保持当前姿态 |
| [11_power.py](hw1/11_power.py) | 读取电量、电压、报警和通信状态 |
| [12_remote.py](hw1/12_remote.py) | 只读查看遥控器状态、摇杆和 16 路通道 |
| [13_camera.py](hw1/13_camera.py) | 独立获取单路或三路相机图像 |

示例中的目标、周期和时长位于脚本内，便于阅读。运动示例执行完毕会停止并退出上下文，
不能将断开连接当作已经失能，也不保证退出后继续保持承载姿态。应按设备操作要求放置负载。

## 使用限制

验证范围、接口适配与操作限制见 [版本与兼容性](docs/hw1/version.md#使用限制)。软件急停不能替代硬件急停；运动接口不提供碰撞检测。

## 许可

许可见 [LICENSE](LICENSE)。
