import type { DefaultTheme } from 'vitepress'

export const groups: DefaultTheme.SidebarItem[] = [
  {
    text: '开始使用', link: '/hw1/quickstart', items: [
      { text: 'SDK 简介', link: '/hw1/getting-started/introduction' },
      { text: '环境与安装', link: '/hw1/getting-started/installation' },
      { text: '第一次连接', link: '/hw1/getting-started/connection' },
      { text: '读取状态', link: '/hw1/getting-started/state' },
      { text: '停止与急停恢复', link: '/hw1/getting-started/stopping' }
    ]
  },
  {
    text: 'SDK API', link: '/hw1/api', items: [
      { text: '整机 HW1', link: '/hw1/api/hw1' },
      { text: '单臂与双臂', link: '/hw1/api/arms' },
      { text: '夹爪', link: '/hw1/api/gripper' },
      { text: '升降', link: '/hw1/api/lift' },
      { text: '底盘', link: '/hw1/api/chassis' },
      { text: '电量', link: '/hw1/api/power' },
      { text: '遥控器', link: '/hw1/api/remote' },
      { text: '相机图像', link: '/hw1/api/camera' }
    ]
  },
  {
    text: '进阶控制', link: '/hw1/advanced', items: [
      { text: '运动任务与取消', link: '/hw1/advanced/tasks' },
      { text: '笛卡尔运动', link: '/hw1/advanced/cartesian' },
      { text: '末端位姿与轨迹规划', link: '/hw1/advanced/planning' },
      { text: 'MIT 与周期控制', link: '/hw1/advanced/periodic' }
    ]
  },
  {
    text: '示例程序', link: '/hw1/examples/', items: [
      { text: '连接单臂与读取状态', link: '/hw1/examples/01_connect_and_state' },
      { text: '单关节运动', link: '/hw1/examples/02_one_joint' },
      { text: '双臂关节运动', link: '/hw1/examples/03_dual_arm' },
      { text: '末端直线运动', link: '/hw1/examples/04_cartesian_move' },
      { text: '升降高度控制', link: '/hw1/examples/05_lift' },
      { text: '底盘速度控制', link: '/hw1/examples/06_chassis' },
      { text: '整机状态', link: '/hw1/examples/07_hw1_state' },
      { text: '夹爪开口与力矩上限', link: '/hw1/examples/08_gripper' },
      { text: '底盘相对位移', link: '/hw1/examples/09_chassis_position' },
      { text: 'MIT 周期保持', link: '/hw1/examples/10_mit_control' },
      { text: '电量与报警', link: '/hw1/examples/11_power' },
      { text: '遥控器全部通道', link: '/hw1/examples/12_remote' },
      { text: '单路与三路相机取帧', link: '/hw1/examples/13_camera' }
    ]
  },
  { text: '问题处理', link: '/hw1/troubleshooting' },
  { text: '版本与兼容性', link: '/hw1/version' }
]

function sidebar(active: number): DefaultTheme.SidebarItem[] {
  return groups.map((group, index) => ({ ...group, ...(group.items ? { collapsed: index !== active } : {}) }))
}

export const sidebars: DefaultTheme.Sidebar = {
  '/hw1/getting-started/': sidebar(0), '/hw1/quickstart': sidebar(0),
  '/hw1/api': sidebar(1), '/hw1/advanced': sidebar(2),
  '/hw1/examples/': sidebar(3), '/hw1/troubleshooting': sidebar(4),
  '/hw1/version': sidebar(5), '/license': []
}
