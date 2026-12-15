# 双臂关节运动

读取左右臂各自的当前姿态，通过 `DualArm.send_pos_vel()` 短时周期保持七关节姿态。SDK 会在首次发送时检查两侧的起点。

## 运行前提

会切换双臂七关节至 POS_VEL 模式，使能并发送当前姿态目标，结束时显式停止两侧七关节。每台设备同一时刻只运行一个控制程序。运动前确认工作空间无障碍、人员远离运动区域且硬件急停可用。退出上下文只释放连接，不自动失能，不保证继续主动保持负载。

## 运行

安装 SDK 后，在文档与示例目录中执行：

```bash
python hw1/03_dual_arm.py
```

下载单文件后，也可在文件所在目录执行 `python 03_dual_arm.py`。

<ExampleDownload file="03_dual_arm.py" />

## 完整代码

<<< ../../../hw1/03_dual_arm.py{python}

## 相关接口

[单臂与双臂](../api/arms.md) · [使用限制](../version.md#使用限制) · [问题处理](../troubleshooting.md)
