# 电量与报警

读取电量、电压、报警和通信状态。

## 运行前提

只读取状态，不控制运动。 同一设备只运行一个读取程序；退出上下文时释放连接。

## 运行

安装 SDK 后，在文档与示例目录中执行：

```bash
python hw1/11_power.py
```

下载单文件后，也可在文件所在目录执行 `python 11_power.py`。

<ExampleDownload file="11_power.py" />

## 完整代码

<<< ../../../hw1/11_power.py{python}

## 相关接口

[电量](../api/power.md) · [使用限制](../version.md#使用限制) · [问题处理](../troubleshooting.md)
