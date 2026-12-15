"""读取头部、左手或右手图像;可选择三路,退出时释放相机."""

import argparse

from libark.robot.hw1.camera import Camera, Cameras


def main(*, role="head", resolution=(640, 480), fps=30, all_cameras=False):
    source = (Cameras(resolution=resolution, fps=fps) if all_cameras
              else Camera(role, resolution=resolution, fps=fps))
    with source:
        devices = (source.head, source.left, source.right) if all_cameras else (source,)
        for camera in devices:
            frame = camera.read(timeout_s=1.0)
            print(frame.role, frame.sequence, frame.timestamp_ns,
                  frame.image.shape, frame.pixel_format)
            print(camera.get_state())
    # 三路分别读取,图像时间不同;图像仅保留在内存中.


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--role", choices=("head", "left", "right"), default="head")
    parser.add_argument("--resolution", choices=("320x240", "640x480", "1280x720"),
                        default="640x480")
    parser.add_argument("--fps", type=float, default=30)
    parser.add_argument("--all", action="store_true", dest="all_cameras")
    args = parser.parse_args()
    main(role=args.role, resolution=tuple(map(int, args.resolution.split("x"))),
         fps=args.fps, all_cameras=args.all_cameras)
