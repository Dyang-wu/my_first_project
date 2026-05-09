import { Button } from '../components/ui/Button';
import { Card, CardBody } from '../components/ui/Card';
import './Home.css';

const projects = [
  {
    title: '树莓派5机械臂视觉控制系统',
    description: '结合 Raspberry Pi 5 与高清摄像头，搭建完整的机械臂视觉抓取系统，实现目标识别与精准的机械运动控制。',
    tags: ['Raspberry Pi 5', 'OpenCV', '机器视觉', '运动控制'],
  },
  {
    title: '大学生创新创业训练计划项目',
    description: '作为核心成员参与大创项目研究，负责撰写3000字以上的个人总结，承担项目中的关键软硬件联调与开发工作。',
    tags: ['团队协作', '项目研发', '硬件控制'],
  },
  {
    title: 'STM32 嵌入式底层交互开发',
    description: '基于 Keil 5 环境进行的底层硬件开发，设计并实现了极简架构下的单按键双 LED 交互逻辑，深化对底层通信与外设控制的理解。',
    tags: ['STM32', 'Keil 5', 'C语言'],
  },
];

const skills = [
  'STM32 / Raspberry Pi 5 硬件开发',
  'OpenCV 图像处理与特征提取',
  'PID / LQR 控制算法与李雅普诺夫稳定性分析',
  'C/C++ 编程',
  '新媒体运营 (微信公众号管理)',
];

export function Home() {
  return (
    <main className="home">
      <section className="home__hero">
        <div className="home__hero-content">
          <span className="home__badge">人工智能学院 · 大三在读</span>
          <h1 className="home__title">
            吴端阳
            <span className="home__title-accent"> Wu Duanyang</span>
          </h1>
          <p className="home__subtitle">
            机器人工程与嵌入式开发。专注于嵌入式系统开发、硬件控制与机器视觉，
            热衷于将控制理论与实际物理硬件相结合，在人工智能与机器人领域不断探索与成长。
          </p>
          <div className="home__hero-actions">
            <Button variant="primary" size="lg" onClick={() => document.querySelector<HTMLElement>('#projects')?.scrollIntoView({ behavior: 'smooth' })}>
              查看项目
            </Button>
            <Button variant="secondary" size="lg" onClick={() => window.location.href = '/contact'}>
              联系我
            </Button>
          </div>
        </div>
        <div className="home__hero-visual">
          <div className="home__hero-placeholder">
            <span className="home__hero-initial">吴</span>
          </div>
        </div>
      </section>

      <section id="projects" className="home__section">
        <h2 className="home__section-title">精选项目</h2>
        <p className="home__section-desc">软硬结合，在实践中探索嵌入式开发与机器视觉的无限可能。</p>
        <div className="home__projects-grid">
          {projects.map((project) => (
            <Card key={project.title} clickable>
              <CardBody>
                <h3 className="home__project-title">{project.title}</h3>
                <p className="home__project-desc">{project.description}</p>
                <div className="home__project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="home__tag">{tag}</span>
                  ))}
                </div>
              </CardBody>
            </Card>
          ))}
        </div>
      </section>

      <section className="home__section home__skills">
        <h2 className="home__section-title">技能 &amp; 工具</h2>
        <div className="home__skills-grid">
          {skills.map((skill) => (
            <span key={skill} className="home__skill-pill">{skill}</span>
          ))}
        </div>
      </section>

      <section className="home__cta">
        <h2 className="home__cta-title">期待与你交流</h2>
        <p className="home__cta-desc">
          有项目合作或交流的想法？欢迎随时联系。
        </p>
        <Button variant="primary" size="lg" onClick={() => window.location.href = '/contact'}>
          开始对话
        </Button>
      </section>
    </main>
  );
}
