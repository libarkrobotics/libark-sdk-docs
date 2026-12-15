"""按毫米开口控制夹爪;力矩上限单位 N·m,运行前确认夹持空间安全."""
import time

from libark.robot.hw1.arm import Arm


def main() -> None:
    with Arm("left") as arm:
        deadline = time.monotonic() + 2.0
        while True:
            state = arm.get_gripper_state()
            if state.status_code not in (None, 0, 1):
                raise RuntimeError("夹爪状态异常,请联系技术支持")
            if state.status_code is not None and all(
                value is not None for value in (state.pos, state.vel, state.torq)
            ):
                break
            if time.monotonic() >= deadline:
                raise RuntimeError("夹爪反馈不完整,请联系技术支持")
            time.sleep(0.02)
        if state.status_code == 0:
            arm.enable(joints=["gripper"])
        # 已使能时,由 move_gripper 使用本次明确的力矩上限接管.
        width = arm.get_gripper_width()
        if width is None:
            raise RuntimeError("夹爪反馈缺失,请联系技术支持")
        target = max(0.0, width - 1.0)  # 从当前开口小幅闭合1 mm
        try:
            arm.move_gripper(width_mm=target, torque_limit_nm=1.0, speed_percent=20)
            print("夹爪开口 mm:", arm.get_gripper_width())
        finally:
            arm.stop(channel="gripper")


if __name__ == "__main__":
    main()
