# 单路与三路相机取帧

读取图像的尺寸、帧号、时间戳和状态。图像保留在内存中，不显示或保存，不控制运动。
同一相机只运行一个采集程序，退出时释放连接。

## 运行

安装 [SDK](../getting-started/installation.md#获取并安装-sdk) 后，在文档与示例目录中执行：

```bash
python hw1/13_camera.py
python hw1/13_camera.py --role left --resolution 320x240
python hw1/13_camera.py --role head --resolution 1280x720
python hw1/13_camera.py --all --resolution 640x480
```

默认只读取头部相机，尺寸为 `640×480`，请求 30 FPS。`--all` 按头部、左手、右手顺序
分别读取，三张图像时间不同。`--fps` 设置请求帧率；设备不支持时会报错。
下载单文件后，可在文件所在目录执行 `python 13_camera.py` 并使用相同参数。

<ExampleDownload file="13_camera.py" />

## 完整代码

<<< ../../../hw1/13_camera.py{python}

## 相关接口

[相机 API](../api/camera.md) · [使用限制](../version.md#使用限制)
