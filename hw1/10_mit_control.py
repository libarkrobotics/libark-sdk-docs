"""进阶: 使用默认增益周期保持当前姿态,不注入前馈力矩."""
import time

from libark.robot.hw1.arm import Arm


def main() -> None:
    with Arm("left") as arm:
        arm.set_mode("mit")
        arm.enable()
        try:
            target = arm.get_state().q7
            period = 1.0 / 200.0
            next_tick = time.monotonic()
            end = time.monotonic() + 1.0
            while time.monotonic() < end:
                arm.send_mit(target)
                next_tick += period
                now = time.monotonic()
                if next_tick <= now:
                    next_tick = now + period
                time.sleep(max(0.0, next_tick - time.monotonic()))
            print("结束位置:", arm.get_state().pos)
        finally:
            arm.stop(channel="joints")


if __name__ == "__main__":
    main()
