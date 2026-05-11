import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Card, CardBody } from '../components/ui/Card';
import { ScrollReveal } from '../components/effects/ScrollReveal';
import { TypewriterText } from '../components/effects/TypewriterText';
import { SkillRadar } from '../components/effects/SkillRadar';
import { AnimatedCounter } from '../components/effects/AnimatedCounter';
import { Hero3D } from '../components/effects/Hero3D';
import { CircuitBackground } from '../components/effects/CircuitBackground';
import { projects } from '../data/projects';
import './Home.css';

const skillItems = [
  { label: '嵌入式', level: 80 },
  { label: 'C/C++', level: 75 },
  { label: 'Python', level: 65 },
  { label: 'OpenCV', level: 60 },
  { label: '控制理论', level: 70 },
  { label: '硬件设计', level: 75 },
];

export function Home() {
  return (
    <main className="home">
      <section className="home__hero">
        <ScrollReveal direction="up">
          <div className="home__hero-content">
            <span className="home__badge">人工智能学院 · 大三在读</span>
            <h1 className="home__title">
              吴端阳
              <span className="home__title-accent"> Wu Duanyang</span>
            </h1>
            <p className="home__subtitle">
              <TypewriterText
                texts={[
                  '机器人工程与嵌入式开发。',
                  '专注于 STM32 / 树莓派硬件开发。',
                  '热衷于机器视觉与控制算法。',
                  '软硬结合，探索人工智能的边界。',
                ]}
                speed={60}
                deleteSpeed={30}
                pauseDuration={2500}
              />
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
        </ScrollReveal>
        <ScrollReveal direction="left" delay={0.2}>
          <div className="home__hero-visual">
            <div className="home__hero-3d-wrap">
              <CircuitBackground />
              <Hero3D />
            </div>
          </div>
        </ScrollReveal>
      </section>

      <section id="projects" className="home__section">
        <ScrollReveal>
          <h2 className="home__section-title">精选项目</h2>
          <p className="home__section-desc">软硬结合，在实践中探索嵌入式开发与机器视觉的无限可能。</p>
        </ScrollReveal>
        <div className="home__projects-grid">
          {projects.map((project, i) => (
            <ScrollReveal key={project.id} delay={i * 0.15} direction="up">
              <Link to={`/projects/${project.id}`} className="home__project-link">
                <Card clickable className="home__project-card">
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
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section className="home__section home__stats">
        <div className="home__stats-grid">
          <ScrollReveal delay={0.1}>
            <div className="home__stat">
              <span className="home__stat-number">
                <AnimatedCounter target={3} suffix="+" />
              </span>
              <span className="home__stat-label">精选项目</span>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <div className="home__stat">
              <span className="home__stat-number">
                <AnimatedCounter target={6} />
              </span>
              <span className="home__stat-label">核心技术</span>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.3}>
            <div className="home__stat">
              <span className="home__stat-number">
                <AnimatedCounter target={2} suffix="年" />
              </span>
              <span className="home__stat-label">开发经验</span>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.4}>
            <div className="home__stat">
              <span className="home__stat-number">
                <AnimatedCounter target={5} suffix="+" />
              </span>
              <span className="home__stat-label">技能方向</span>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="home__section home__skills">
        <ScrollReveal>
          <h2 className="home__section-title">技能 &amp; 工具</h2>
        </ScrollReveal>
        <div className="home__skills-layout">
          <ScrollReveal direction="left" delay={0.1}>
            <div className="home__skills-radar">
              <SkillRadar skills={skillItems} size={320} />
            </div>
          </ScrollReveal>
          <ScrollReveal direction="right" delay={0.2}>
            <div className="home__skills-grid">
              {[
                'STM32 / Raspberry Pi 5 硬件开发',
                'OpenCV 图像处理与特征提取',
                'PID / LQR 控制算法与李雅普诺夫稳定性分析',
                'C/C++ 编程',
                '新媒体运营 (微信公众号管理)',
              ].map((skill) => (
                <span key={skill} className="home__skill-pill">{skill}</span>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="home__cta">
        <ScrollReveal>
          <h2 className="home__cta-title">期待与你交流</h2>
          <p className="home__cta-desc">
            有项目合作或交流的想法？欢迎随时联系。
          </p>
          <div className="home__cta-actions">
            <Button variant="primary" size="lg" onClick={() => window.location.href = '/contact'}>
              开始对话
            </Button>
            <Link to="/lab">
              <Button variant="secondary" size="lg">探索硬件展厅</Button>
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </main>
  );
}
