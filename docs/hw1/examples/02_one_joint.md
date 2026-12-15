# 单关节运动

在当前姿态附近移动 j3，等待轨迹下发并进入目标保持，不判断实际到位。

## 运行前提

会使能左臂并发送小幅关节运动，结束时显式调用 `stop()`。每台设备同一时刻只运行一个控制程序。运动前确认工作空间无障碍、人员远离运动区域且硬件急停可用。退出上下文只释放连接，不自动失能，不保证继续主动保持负载。

## 运行

安装 SDK 后，在文档与示例目录中执行：

```bash
python hw1/02_one_joint.py
```

下载单文件后，也可在文件所在目录执行 `python 02_one_joint.py`。

<ExampleDownload file="02_one_joint.py" />

## 完整代码

<<< ../../../hw1/02_one_joint.py{python}

## 相关接口

[单臂与双臂](../api/arms.md) · [使用限制](../version.md#使用限制) · [问题处理](../troubleshooting.md)
