# 连接单臂与读取状态

连接左臂并输出各轴反馈，不主动使能。

## 运行前提

只读取状态，不主动发送运动目标。每台设备同一时刻只运行一个控制程序。退出上下文只释放连接，不发送停止或失能命令。

## 运行

安装 SDK 后，在文档与示例目录中执行：

```bash
python hw1/01_connect_and_state.py
```

下载单文件后，也可在文件所在目录执行 `python 01_connect_and_state.py`。

<ExampleDownload file="01_connect_and_state.py" />

## 完整代码

<<< ../../../hw1/01_connect_and_state.py{python}

## 相关接口

[单臂与双臂](../api/arms.md) · [使用限制](../version.md#使用限制) · [问题处理](../troubleshooting.md)
