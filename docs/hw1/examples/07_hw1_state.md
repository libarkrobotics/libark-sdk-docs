# 整机状态

连接整机，读取双臂、底盘、升降和电量。

## 运行前提

本例不调用 `enable()`。升降必须在可靠支撑的机械最低位置启动，上行路径无阻碍。请先退出其他控制程序。

退出 `with` 时，底盘会向反馈显示已使能且处于速度模式的车轮发送零速指令。机械臂和本例中未接管的升降直接断开。整机不会自动失能。

## 运行

安装 SDK 后，在文档与示例目录中执行：

```bash
python hw1/07_hw1_state.py
```

下载单文件后，也可在文件所在目录执行 `python 07_hw1_state.py`。

<ExampleDownload file="07_hw1_state.py" />

## 完整代码

<<< ../../../hw1/07_hw1_state.py{python}

## 相关接口

[整机 HW1](../api/hw1.md) · [使用限制](../version.md#使用限制) · [问题处理](../troubleshooting.md)
