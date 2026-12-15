# MIT 周期保持

周期发送当前七关节姿态，演示 MIT 调用。

## 运行前提

会使能左臂并持续发送保持目标，结束时显式停止七关节；Python 循环不保证硬实时。每台设备同一时刻只运行一个控制程序。运动前确认工作空间无障碍、人员远离运动区域且硬件急停可用。退出上下文只释放连接，不自动失能，不保证继续主动保持负载。

## 运行

安装 SDK 后，在文档与示例目录中执行：

```bash
python hw1/10_mit_control.py
```

下载单文件后，也可在文件所在目录执行 `python 10_mit_control.py`。

<ExampleDownload file="10_mit_control.py" />

## 完整代码

<<< ../../../hw1/10_mit_control.py{python}

## 相关接口

[MIT 与周期控制](../advanced/periodic.md) · [使用限制](../version.md#使用限制) · [问题处理](../troubleshooting.md)
