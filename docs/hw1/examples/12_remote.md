# 遥控器全部通道

读取摇杆和 CH1～CH16 的归一化输入。

## 运行前提

只读取输入，不控制机器人运动。 同一设备只运行一个读取程序；退出上下文时释放连接。

## 运行

安装 SDK 后，在文档与示例目录中执行：

```bash
python hw1/12_remote.py
```

下载单文件后，也可在文件所在目录执行 `python 12_remote.py`。

<ExampleDownload file="12_remote.py" />

## 完整代码

<<< ../../../hw1/12_remote.py{python}

## 相关接口

[遥控器](../api/remote.md) · [使用限制](../version.md#使用限制) · [问题处理](../troubleshooting.md)
