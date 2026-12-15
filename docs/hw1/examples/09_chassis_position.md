# 底盘相对位移

创建相对位置任务，并演示等待、取消和停车。

## 运行前提

会使能底盘并移动机器人。 每台设备同一时刻只运行一个控制程序。运动前确认工作空间无障碍、人员远离运动区域且硬件急停可用。退出上下文会停止并断开，不自动失能，不保证继续主动保持负载。

## 运行

安装 SDK 后，在文档与示例目录中执行：

```bash
python hw1/09_chassis_position.py
```

下载单文件后，也可在文件所在目录执行 `python 09_chassis_position.py`。

<ExampleDownload file="09_chassis_position.py" />

## 完整代码

<<< ../../../hw1/09_chassis_position.py{python}

## 相关接口

[底盘](../api/chassis.md) · [使用限制](../version.md#使用限制) · [问题处理](../troubleshooting.md)
