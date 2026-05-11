import { ScrollReveal } from '../components/effects/ScrollReveal';
import { Card, CardBody } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Terminal } from '../components/effects/Terminal';
import { motion } from 'framer-motion';
import './Lab.css';

const hardware = [
  { name: 'Raspberry Pi 5', icon: '🖥️', desc: '高性能单板计算机，运行 Linux 系统', category: '主控' },
  { name: 'STM32F103', icon: '🔌', desc: 'ARM Cortex-M3 微控制器', category: '主控' },
  { name: 'USB 摄像头', icon: '📷', desc: '1080P 高清图像采集', category: '传感器' },
  { name: '舵机 SG90', icon: '🔧', desc: 'PWM 控制微型伺服电机', category: '执行器' },
  { name: 'LED 模块', icon: '💡', desc: 'GPIO 输出测试与指示', category: '外围' },
  { name: '按钮模块', icon: '🔘', desc: '数字输入触发信号', category: '外围' },
  { name: '杜邦线', icon: '🔗', desc: '面包板连接跳线', category: '配件' },
  { name: '面包板', icon: '📋', desc: '无焊接电路原型搭建', category: '配件' },
];

const environments = [
  { name: 'Keil 5', icon: '💻', desc: 'STM32 嵌入式 C 开发', type: 'IDE' },
  { name: 'VS Code', icon: '📝', desc: 'Python / Web 主力编辑器', type: 'IDE' },
  { name: 'PlatformIO', icon: '⚙️', desc: '嵌入式开发框架', type: '框架' },
  { name: 'OpenCV', icon: '👁️', desc: '计算机视觉库', type: '库' },
  { name: 'Git / GitHub', icon: '📦', desc: '版本控制与协作', type: '工具' },
  { name: 'Linux CLI', icon: '🐧', desc: '命令行开发环境', type: '环境' },
];

const flowSteps = [
  { label: '代码编写', desc: 'Keil 5 / VS Code', icon: '✍️' },
  { label: '编译烧录', desc: '交叉编译 → Flash', icon: '⚡' },
  { label: '硬件连接', desc: 'GPIO / 串口 / I²C', icon: '🔗' },
  { label: '调试测试', desc: '逻辑分析仪 / 串口日志', icon: '🔍' },
  { label: '迭代优化', desc: 'PID 调参 / 防抖优化', icon: '🔄' },
];

export function Lab() {
  return (
    <main className="lab">
      <section className="lab__hero">
        <ScrollReveal>
          <h1 className="lab__title">硬件展厅</h1>
          <p className="lab__subtitle">从芯片到系统，每一步都值得被看见</p>
        </ScrollReveal>
      </section>

      {/* 硬件清单 */}
      <section className="lab__section">
        <ScrollReveal>
          <h2 className="lab__section-title">硬件清单</h2>
          <p className="lab__section-desc">日常开发所用的核心元器件与模块</p>
        </ScrollReveal>
        <div className="lab__grid">
          {hardware.map((item, i) => (
            <ScrollReveal key={item.name} delay={i * 0.06}>
              <Card className="lab__item-card">
                <CardBody>
                  <div className="lab__item-header">
                    <span className="lab__item-icon">{item.icon}</span>
                    <span className="lab__item-category">{item.category}</span>
                  </div>
                  <h3 className="lab__item-name">{item.name}</h3>
                  <p className="lab__item-desc">{item.desc}</p>
                </CardBody>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* 开发环境 */}
      <section className="lab__section lab__section--alt">
        <ScrollReveal>
          <h2 className="lab__section-title">开发环境</h2>
          <p className="lab__section-desc">熟练使用的工具链与平台</p>
        </ScrollReveal>
        <div className="lab__env-grid">
          {environments.map((env, i) => (
            <ScrollReveal key={env.name} delay={i * 0.08}>
              <motion.div
                className="lab__env-card"
                whileHover={{ scale: 1.05, y: -4 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <span className="lab__env-icon">{env.icon}</span>
                <div className="lab__env-info">
                  <span className="lab__env-name">{env.name}</span>
                  <span className="lab__env-type">{env.type}</span>
                </div>
                <p className="lab__env-desc">{env.desc}</p>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* 开发流程 */}
      <section className="lab__section">
        <ScrollReveal>
          <h2 className="lab__section-title">开发流程</h2>
          <p className="lab__section-desc">从想法到实现的标准工作流</p>
        </ScrollReveal>
        <div className="lab__flow">
          {flowSteps.map((step, i) => (
            <ScrollReveal key={step.label} delay={i * 0.1}>
              <div className="lab__flow-step">
                <div className="lab__flow-badge">{step.icon}</div>
                <div className="lab__flow-info">
                  <span className="lab__flow-label">{step.label}</span>
                  <span className="lab__flow-desc">{step.desc}</span>
                </div>
                {i < flowSteps.length - 1 && <div className="lab__flow-arrow">→</div>}
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* 终端模拟器 */}
      <section className="lab__section lab__section--alt">
        <ScrollReveal>
          <h2 className="lab__section-title">命令行接口</h2>
          <p className="lab__section-desc">像操作开发板一样浏览我的技术栈</p>
        </ScrollReveal>
        <ScrollReveal delay={0.2}>
          <div className="lab__terminal-wrap">
            <Terminal />
          </div>
        </ScrollReveal>
      </section>

      {/* CTA */}
      <section className="lab__cta">
        <ScrollReveal>
          <h2 className="lab__cta-title">有硬件相关的想法？</h2>
          <p className="lab__cta-desc">对嵌入式开发感兴趣，欢迎交流</p>
          <Button variant="primary" size="lg" onClick={() => window.location.href = '/contact'}>
            一起探索
          </Button>
        </ScrollReveal>
      </section>
    </main>
  );
}
