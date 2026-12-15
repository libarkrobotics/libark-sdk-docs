"""从当前姿态小幅移动 j3;运行前确认工作空间安全."""
from libark.robot.hw1.arm import Arm


def main() -> None:
    with Arm("left") as arm:
        arm.enable()
        try:
            state = arm.get_state()
            if not state.ok:
                raise RuntimeError("反馈不完整,请联系技术支持")
            target = {"j3": state["j3"].pos + 0.02}  # 其余关节由 SDK 保持当前角度
            arm.move_joints(target, speed_percent=20)
            print("轨迹下发完成,当前反馈:", arm.get_state().pos)
        finally:
            arm.stop()


if __name__ == "__main__":
    main()
