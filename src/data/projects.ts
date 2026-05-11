export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  fullDescription: string[];
  tags: string[];
  techStack: { name: string; icon: string }[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  period: string;
  highlights: string[];
}

export const projects: Project[] = [
  {
    id: 'raspi-arm',
    title: '树莓派5 机械臂视觉控制系统',
    subtitle: '视觉引导的智能抓取',
    description: '结合 Raspberry Pi 5 与高清摄像头，搭建完整的机械臂视觉抓取系统，实现目标识别与精准的机械运动控制。',
    fullDescription: [
      '本项目基于 Raspberry Pi 5 高性能单板计算机，结合 USB 高清摄像头构建实时视觉反馈系统。利用 OpenCV 进行颜色空间转换、轮廓检测与目标定位，通过逆运动学解算将目标坐标转化为机械臂各关节的 PWM 控制信号。',
      '系统采用模块化架构：视觉模块负责图像采集与目标识别，控制模块负责运动规划与轨迹生成，驱动模块负责底层 PWM 信号输出与舵机控制。三者通过进程间通信协同工作，确保实时性与稳定性。',
      '在实际测试中，系统能够以 30fps 的帧率实现颜色目标的准确识别与抓取，定位误差控制在 ±2mm 以内。',
    ],
    tags: ['Raspberry Pi 5', 'OpenCV', '机器视觉', '运动控制'],
    techStack: [
      { name: 'Raspberry Pi 5', icon: '🖥️' },
      { name: 'Python 3', icon: '🐍' },
      { name: 'OpenCV', icon: '👁️' },
      { name: 'GPIO / PWM', icon: '⚡' },
      { name: '摄像头模块', icon: '📷' },
      { name: '舵机', icon: '🔧' },
    ],
    difficulty: 'advanced',
    period: '2025',
    highlights: ['30fps 实时视觉处理', '±2mm 定位精度', '模块化架构', '逆运动学解算'],
  },
  {
    id: 'dachuang',
    title: '大学生创新创业训练计划项目',
    subtitle: '产学研协同创新',
    description: '作为核心成员参与大创项目研究，负责撰写3000字以上的个人总结，承担项目中的关键软硬件联调与开发工作。',
    fullDescription: [
      '本项目为大学生创新创业训练计划资助项目，围绕嵌入式系统与智能控制方向展开研究。作为团队核心成员，我主要负责硬件平台的搭建与软件系统的联调测试，确保各模块之间的协同工作。',
      '在项目实施过程中，采用敏捷开发方法进行迭代优化，定期进行阶段性汇报与成果展示。个人独立完成了 3000 字以上的项目总结报告，系统性地梳理了项目的技术路线、实现难点与创新之处。',
      '通过该项目的历练，不仅提升了团队协作与项目管理能力，更深入理解了从需求分析到系统交付的完整工程流程。',
    ],
    tags: ['团队协作', '项目研发', '硬件控制'],
    techStack: [
      { name: 'STM32', icon: '🔌' },
      { name: 'C 语言', icon: '📟' },
      { name: '传感器', icon: '📡' },
      { name: '技术文档', icon: '📝' },
    ],
    difficulty: 'intermediate',
    period: '2024 - 2025',
    highlights: ['核心成员', '3000字 技术报告', '软硬件联调', '敏捷开发'],
  },
  {
    id: 'stm32-led',
    title: 'STM32 嵌入式底层交互开发',
    subtitle: '极简架构下的精巧逻辑',
    description: '基于 Keil 5 环境进行的底层硬件开发，设计并实现了极简架构下的单按键双 LED 交互逻辑，深化对底层通信与外设控制的理解。',
    fullDescription: [
      '本项目在 Keil 5 集成开发环境下，基于 STM32 微控制器进行裸机开发。核心目标是利用单个物理按键实现两个 LED 灯的复合控制逻辑：单击切换 LED1 状态，双击切换 LED2 状态，长按实现全亮/全灭。',
      '通过深入理解 GPIO 输入输出模式、外部中断机制与定时器计数原理，设计了防抖算法与状态机模型，确保按键操作的准确性与响应速度。',
      '此项目展示了在资源极度受限的嵌入式环境中，如何通过精巧的软件设计弥补硬件资源的不足，体现了扎实的底层开发功底。',
    ],
    tags: ['STM32', 'Keil 5', 'C语言'],
    techStack: [
      { name: 'STM32F103', icon: '🔌' },
      { name: 'Keil 5', icon: '💻' },
      { name: 'C 语言', icon: '📟' },
      { name: 'GPIO', icon: '⚡' },
      { name: '定时器', icon: '⏱️' },
      { name: '中断', icon: '🔔' },
    ],
    difficulty: 'intermediate',
    period: '2024',
    highlights: ['单按键双逻辑', '状态机设计', '防抖算法', '裸机开发'],
  },
];

export function getProjectById(id: string): Project | undefined {
  return projects.find((p) => p.id === id);
}
