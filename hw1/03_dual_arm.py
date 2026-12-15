"""双臂周期位置控制;以各自当前姿态作为目标."""

import time

from libark.robot.hw1.arm import DualArm


def main() -> None:
    with DualArm() as arms:
        arms.set_mode("pos_vel")
        arms.enable()
        try:
            state = arms.get_state()
            left, right = state.left.q7, state.right.q7
            for _ in range(20):
                arms.send_pos_vel(left, right)
                time.sleep(0.005)
            print("左臂反馈:", arms.left.get_state().pos)
            print("右臂反馈:", arms.right.get_state().pos)
        finally:
            arms.stop(channel="joints")


if __name__ == "__main__":
    main()
