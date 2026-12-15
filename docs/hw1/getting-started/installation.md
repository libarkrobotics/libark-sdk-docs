# 环境与安装

## 支持环境

使用设备配套的 Linux 环境和 CPython 3.10、3.12 或 3.14（常规 GIL 构建）。安装包必须与 Python 小版本、系统和 CPU 架构匹配；Python 3.12 的编译包不能直接用于其他 Python 小版本。

```bash
python --version
```

## 获取并安装 SDK

向技术支持获取与当前 Python、系统和 CPU 架构匹配的 SDK wheel，替换下方路径为实际文件：

```bash
python -m pip install "/下载目录/实际SDK安装包文件名.whl"
```

若已安装同版本的旧安装包，在上述命令中增加 `--force-reinstall`，确保替换已安装的程序文件。

pip 会自动安装依赖，首次安装通常需要联网。安装和运行示例时请使用同一个 Python 环境。

文档及示例与安装包分别提供。

## 相机依赖

OpenCV（`opencv-python-headless>=4.12`）是 SDK 的必选依赖，随 SDK 自动安装。
相机支持设备配套的 Linux 环境。

## 确认安装

```bash
python -m pip show libark_sdk opencv-python-headless
python -c "from libark.robot.hw1 import HW1; print('SDK 导入成功')"
python -c "import cv2; print('OpenCV', cv2.__version__)"
```

安装包名称为 `libark_sdk`，代码入口为 `libark.robot.hw1`。导入不会连接设备。本指南使用 SDK `0.6.8`。确认版本后继续 [第一次连接](connection.md)。

Python 3.10 中如需捕获汇总异常，使用 `from exceptiongroup import ExceptionGroup`；
Python 3.12 和 3.14 使用内置的 `ExceptionGroup`。兼容依赖由安装工具自动安装。

## 安装失败

检查安装包是否匹配当前 Python 小版本、系统和架构。保留完整错误信息，向技术支持提供 Python 版本、系统架构及安装包文件名；不要将其他平台的安装包强行安装。

若相机提示缺少 OpenCV，说明当前 Python 环境中的 SDK 依赖安装不完整。
请在运行程序的同一 Python 环境中重新执行 SDK 安装命令，并完成上面的安装确认。
