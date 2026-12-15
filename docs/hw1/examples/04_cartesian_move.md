# 末端直线运动

保持当前姿态，在末端附近执行短距离直线运动。轨迹末点下发并进入保持后完成，随后打印实际反馈，不判断实际到位。

## 运行前提

会使能左臂并移动末端，结束时显式调用 `stop()`；不提供碰撞检测。每台设备同一时刻只运行一个控制程序。运动前确认工作空间无障碍、人员远离运动区域且硬件急停可用。退出上下文只释放连接，不自动失能，不保证继续主动保持负载。

## 运行

安装 SDK 后，在文档与示例目录中执行：

```bash
python hw1/04_cartesian_move.py
```

下载单文件后，也可在文件所在目录执行 `python 04_cartesian_move.py`。

<ExampleDownload file="04_cartesian_move.py" />

## 完整代码

<<< ../../../hw1/04_cartesian_move.py{python}

## 相关接口

[笛卡尔运动](../advanced/cartesian.md) · [使用限制](../version.md#使用限制) · [问题处理](../troubleshooting.md)
