# 相机图像

`Camera` 独立获取头部或手部相机图像，不连接运动组件，也不包含在 `HW1` 的连接与状态中。
OpenCV 随 SDK 自动安装，见[相机依赖](../getting-started/installation.md#相机依赖)。

## 单路与三路

```python
from libark.robot.hw1.camera import Camera, Cameras

with Camera("head", resolution=(1280, 720), fps=30) as camera:
    frame = camera.read(timeout_s=1.0)
    image = frame.image
    print(image.shape, frame.timestamp_ns)

with Cameras() as cameras:
    left = cameras.left.read(timeout_s=1.0)
    right = cameras.right.read(timeout_s=1.0)
```

`Camera(role, *, resolution=None, fps=None)` 的角色为 `head`、`left` 或 `right`。
`resolution` 是正整数 `(宽度, 高度)`，单位为像素；`fps` 为请求帧率，单位为帧/秒。
省略时使用 `640×480`、30 FPS。常用尺寸为 `320×240`、`640×480`、`1280×720`；
也可请求设备支持的其他尺寸。不支持的尺寸、帧率或实际协商结果与请求不一致时，连接失败，
不会静默降低画质。`read()` 返回 BGR 图像。

`Cameras(*, resolution=None, fps=None)` 使用相同参数创建 `.head`、`.left`、`.right`。
三路全部收到首帧后才完成连接；任一路启动失败会清理本次连接。运行中一路故障不会主动
关闭其他两路。分别取帧不保证曝光同步，时间戳也不是曝光时间。

## 图像结果

`read(timeout_s=1.0)` 等待调用之后到达的新帧，返回 `CameraFrame`。
`timeout_s` 必须是有限正数，单位为秒。处理较慢时会跳过中间帧，不提供逐帧录像保证。

| 字段 | 含义 |
|---|---|
| `role` | `head`、`left` 或 `right` |
| `image` | 独立持有的 NumPy `uint8` 数组，形状为 `(高度, 宽度, 3)` |
| `pixel_format` | 固定为 `bgr8`，最后一维依次是蓝、绿、红 |
| `sequence` | 本次连接内从 1 递增的帧号，重新连接后重新计数 |
| `timestamp_ns` | 主机收到并解码完成的单调时钟时间，单位 ns，不是日历时间 |

图像可以由调用者修改，后续采集不会覆盖已返回的数组。SDK 不自动保存图像。

## 状态与释放

`get_state()` 立即返回不可变的 `CameraState`，不包含图像：

| 字段 | 含义 |
|---|---|
| `role` / `timestamp_ns` | 相机角色及快照生成时的单调时间，单位 ns |
| `connected` | 是否已完成连接且没有采集故障 |
| `online` | 是否最近 0.5 秒内有有效图像；连接状态不保证图像新鲜 |
| `fault` | 异常说明，正常时为 `None` |
| `last_frame_timestamp_ns` / `last_sequence` | 最近有效图像的时间与帧号，尚无数据时为 `None` |
| `width` / `height` / `fps` | 协商后的宽度、高度和帧率；不是实测接收帧率，未知时为 `None` |

构造不打开设备。`connect()` 返回 `None`，默认等待首帧 2 秒；进入 `with` 自动调用它。
`disconnect()` 返回 `None`，可重复调用；退出上下文自动断开。断开后可以显式重连，运行故障不会自动恢复。
同一相机同一时刻只由一个程序采集；组件没有使能、停止或急停接口。

## 失败处理

- 未连接、完成断开后读取图像或状态：`RuntimeError`。
- 等待首帧或新帧超时：`TimeoutError`，不会返回旧图像或伪造黑图；新帧等待超时不自动断开。
- 设备不可访问、参数不支持或采集失败：`OSError`。运行故障可通过 `get_state().fault` 查看。
- SDK 必选的 OpenCV 依赖缺失：`ImportError`，按[安装失败说明](../getting-started/installation.md#安装失败)修复当前 Python 环境。
- 设备释放受阻时，默认等待释放 2 秒；超时抛出 `TimeoutError`，设备可能仍在清理。
  等待后再次调用 `disconnect()`；清理完成前不能重新连接。
- 操作与清理同时失败，或多路清理失败：汇总异常保留各项错误，异常捕获方式见[环境与安装](../getting-started/installation.md)。

持续无法初始化或取图时，请保留错误信息并联系技术支持。硬件验证范围见[使用限制](../version.md#使用限制)。

## 示例

[单路与三路相机取帧](../examples/13_camera.md)
