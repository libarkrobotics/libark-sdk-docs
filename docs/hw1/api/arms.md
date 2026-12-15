# 单臂与双臂

单臂使用 `Arm("left")` 或 `Arm("right")`；双臂使用 `DualArm()`，通过 `.left` 和 `.right` 访问两侧。每臂有七个臂关节及一个独立夹爪。关节目标单位为 rad，速度单位为 rad/s，力矩单位为 N·m。

## 接口

| 调用形式 | 行为 / 返回值 |
|---|---|
| `arm.move_joints(angles, speed_percent=30, blocking=True)` | 七关节平滑位置运动，不控制夹爪 |
| `arm.enable(joints=None)` | 默认使能八轴；`joints=["j3"]` 或 `["gripper"]` 只使能所选轴 |
| `arm.disable(joints=None)` | 默认失能八轴；指定名称只失能所选轴，但会取消整臂旧任务与保持 |
| `arm.stop(channel="all")` | 默认停止七关节与夹爪；可选 `"joints"` 或 `"gripper"`，停止所选通道并保持当前位置，不失能 |
| `arm.set_mode(mode)` | 切换全部七个臂关节；`mode="mit"` 或 `"pos_vel"`，无 `joints` 参数，夹爪不受影响；实际切换可能使能这些关节 |
| `arm.get_angles()` | 七维 `list[float \| None]`，顺序为 `ARM_JOINT_NAMES`（j1..j7） |
| `arm.num_joints` | 固定为 7，不包含夹爪，不随连接状态变化 |
| `arm.get_state()` | `ArmState` |
| `arm.get_end_pose()` | `CartesianPose`；所需反馈缺失时抛异常 |
| `dual_arm.move_joints(left_angles, right_angles, speed_percent=30, blocking=True)` | 双臂七关节运动，共同时间轴 |
| `dual_arm.enable(joints=None)` / `disable(joints=None)` | 对已连接两侧应用同一组关节名；只操作一侧请调用 `.left` / `.right` |
| `dual_arm.stop(channel="all")` | 对已连接两侧停止指定通道 |
| `dual_arm.set_mode(mode)` | 两侧七关节模式，均不影响夹爪 |
| `dual_arm.get_angles()` | 两个七维位置列表组成的元组 |
| `dual_arm.get_state()` | `DualArmState` |
| `dual_arm.get_end_pose()` | `DualArmPose(left, right)`；未连接或缺位置反馈的一侧为 `None` |

七关节的 `get_angles()` 和 `get_state().pos` 返回原始关节角度，缺失反馈为 `None`。

七关节运动启动时由 SDK 检查原始反馈。越限超过 `0.3°`（约 `0.005236 rad`）则拒绝启动；
在容差内，轨迹以对应限位作为起点。轨迹目标须在限位内。

## 目标与速度

`angles` 接受七维角度列表或非空 `j1..j7` 名称映射；映射未指定关节保持当前反馈位置，不能包含夹爪。越界或非有限目标会被拒绝，不静默限幅。运动前必须使能，所需位置和速度反馈必须有效。

`joints` 是 `j1..j7` / `gripper` 名称序列。单独控制夹爪时可只使能 `gripper`。

`set_mode()` 针对全部七关节，实际切模式可能使能它们。随后只使能指定轴，不会撤销其他轴此前的使能。

局部 `disable()` 会取消该臂全部旧任务和主动保持，因此不要在其他关节仍需保持或运动时调用。需要保持当前关节位置用 `stop()`，需要卸力才用 `disable()`；两者都不保证负载安全。

`speed_percent` 为 1～100，默认 30，相对交付运动速度上限，不是绝对 rad/s。高层接口自动持续发送目标，无需编写刷新循环。

## 完成与失败

`move_joints()`、`move_to_pose()` 和 `move_to_pose_linear()` 的单臂、双臂接口，在 MIT 和 POS_VEL 下均按轨迹时间下发，最后一点发送并建立目标保持后完成；双臂须两侧均完成。不根据位置误差、反馈速度或连续稳定时间判断完成，也不因未到位报错。

`blocking=True` 等待上述过程并返回 `True`；`blocking=False` 在规划和启动检查后返回后台任务 `ArmMotion`，不等轨迹下发结束，其 `wait()` 等待同一完成条件。成功只说明轨迹下发完成，实际位置请读取 `get_angles()` / `get_end_pose()`。发送失败、无效反馈仍会报错，停止或替换会取消原任务。详见 [运动任务与取消](../advanced/tasks.md)。

完成后持续保持最终目标；需要停车时显式调用 `stop()`。退出上下文只取消 SDK 输出并断开，不发送停止或失能命令；断开后不保证继续保持。

## 状态字段

八轴状态顺序为 `JOINT_NAMES`：`j1, j2, j3, j4, j5, j6, j7, gripper`；七关节目标顺序为 `ARM_JOINT_NAMES`：`j1..j7`。

| 类型 | 主要字段 |
|---|---|
| `MotorState` | `pos`、`vel`、`torq`；缺反馈均为 `None`。`t_mos` / `t_rotor` 为可选温度（°C） |
| `ArmState` | 八维 `pos` / `vel` / `torq` / `mode`；`state["j3"]` 返回 `MotorState` |
| `ArmState.ok` | 八轴位置都有反馈 |
| `ArmState.q7` | 前七轴角度列表；任一位置缺失抛 `RuntimeError` |
| `DualArmState` | `left` / `right` 为 `ArmState` |

`timestamp_ns` 为单调时钟纳秒，不是日历时间。未知关节名访问状态抛 `KeyError`；无反馈不填零。`state["gripper"].require_pos("gripper")` 返回有效位置，缺失时抛 `RuntimeError`。

请将状态快照作为只读数据使用；需要修改列表或字典时，先用 `state.model_copy(deep=True)` 创建独立副本。

## 示例

[单关节运动](../examples/02_one_joint.md) · [双臂关节运动](../examples/03_dual_arm.md) · [夹爪控制](gripper.md)
