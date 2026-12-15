# 夹爪

高层夹爪控制使用开口 mm 和力矩上限 N·m。夹爪与七个臂关节可以分别运动和保持。

## 接口

| 调用形式 | 行为 / 返回值 |
|---|---|
| `arm.move_gripper(width_mm, torque_limit_nm, speed_percent=30, blocking=True)` | 开口＋力矩上限，仅切夹爪力位模式，不切臂关节模式 |
| `arm.get_gripper_width()` | 当前估算开口 mm，缺反馈为 `None` |
| `arm.get_gripper_state()` | 独立夹爪 `MotorState`，单位 rad、rad/s、N·m |
| `dual_arm.move_gripper(left_width_mm, right_width_mm, torque_limit_nm, speed_percent=30, blocking=True)` | 双夹爪运动，共同时间轴 |
| `dual_arm.get_gripper_width()` | 左右开口 mm 元组，缺反馈/未连接侧为 `None` |
| `dual_arm.get_gripper_state()` | 左右夹爪 `MotorState` 元组；未连接侧为缺反馈状态 |

`get_gripper_state()` 保留原始角度。估算开口和计算运动起点时，角度越过机械限位不超过
`0.3°`，SDK 会发出警告并按对应端点处理。超过容差会报错，请联系技术支持。
估算开口可达 88 mm，运动目标上限为 86 mm。停止保持有单独的[位置容差](../getting-started/stopping.md)。

## 参数与前提

`width_mm` 为 0～86 mm：0 为闭合，86 为当前允许的最大开口。`torque_limit_nm` 必填，范围为大于 0 且不超过 6 N·m。`speed_percent` 为 1～100，默认 30。运动前须使能，所需位置和速度反馈须有效。

仅操作夹爪时，通过 `arm.get_gripper_state()` 检查其反馈：状态码 `0` 表示未使能，状态码 `1` 表示已使能。两种状态都可以调用 `arm.enable(joints=["gripper"])`。若电机仍停留在上次程序的力位模式，而本次进程还没有力矩上限，使能、停止和切换模式会先恢复 MIT，不因此报错。随后用带本次力矩上限的 `move_gripper()` 进入力位控制。反馈缺失或其他状态码应停止使用并联系技术支持。

`move_gripper()` 使用受力矩限制的位置模式，不改变七个臂关节的模式。双臂形式共用力矩上限，分别设置时使用 `.left` 与 `.right`。

## 完成与保持

默认阻塞调用成功返回 `True`；非阻塞调用返回 `ArmMotion`，等待与取消见 [运动任务](../advanced/tasks.md)。

闭合时也可在力矩达到设定上限的 90% 且速度足够低、持续稳定后完成，实际开口可能仍大于目标。该条件不证明物体已可靠夹住，张开动作不会按力矩条件提前完成。

到位或接触后持续发送受限最终目标。`stop()` / `cancel()` 改为当前位置保持但不移除力矩限制，不保证原夹持力。受限位置模式在 `state.mode` 中标为 `"pos_vel"`。

## 开口与力矩的含义

`get_gripper_width()` 根据角度反馈估算开口，缺反馈时返回 `None`。实际指尖间距需要独立测量。`torque_limit_nm` 指定夹爪电机的力矩上限，不能直接当作指尖夹持力，也不能保证瞬时力矩始终低于请求值。验证范围见[使用限制](../version.md#使用限制)。

## 示例

```python
arm.move_gripper(width_mm=40.0, torque_limit_nm=1.5, speed_percent=20)
print(arm.get_gripper_width())
```

以上片段在已连接、使能且反馈有效的 `arm` 上调用。完整脚本见 [夹爪开口与力矩上限](../examples/08_gripper.md)，原始角度周期控制见 [MIT 与周期控制](../advanced/periodic.md)。
