import { Card, CardBody } from '../components/ui/Card';
import { ScrollReveal } from '../components/effects/ScrollReveal';
import { GitHubHeatmap } from '../components/effects/GitHubHeatmap';
import './About.css';

const experience = [
  {
    period: '大一至大二',
    role: '奖学金获得者 / 优秀学生',
    company: '人工智能学院',
    description: '连续两年获得奖学金，保持优异的学术成绩，并在专业课程中建立扎实的控制理论基础。',
  },
  {
    period: '近年',
    role: '志愿服务者 / 优秀团员候选人',
    company: '共青团 / 渡江战役遗址',
    description: '积极发挥共青团员模范带头作用，曾在渡江战役遗址担任志愿者，具备强烈的社会责任感与团队奉献精神。',
  },
  {
    period: '至今',
    role: '公众号主理人',
    company: '"随橙想呢er"',
    description: '独立运营微信公众号，紧跟情感与社交赛道热门话题，进行内容策划与网页版后台维护，探索自我表达与受众互动。',
  },
];

export function About() {
  return (
    <main className="about">
      <section className="about__hero">
        <ScrollReveal>
          <h1 className="about__title">关于我</h1>
          <p className="about__intro">
            我是一名人工智能学院机器人工程专业的大三学生，专注于嵌入式系统开发、硬件控制与机器视觉。
            热衷于将控制理论与实际物理硬件相结合，致力于在人工智能与机器人领域不断探索与成长。
          </p>
        </ScrollReveal>
      </section>

      <section className="about__github">
        <ScrollReveal>
          <h2 className="about__heading">GitHub 活动</h2>
          <GitHubHeatmap />
        </ScrollReveal>
      </section>

      <section className="about__content">
        <ScrollReveal direction="left">
          <div className="about__bio">
            <h2 className="about__heading">我的理念</h2>
            <p>
              我相信"软硬结合"是通往未来的钥匙。在技术上，我不仅追求代码逻辑的美感和算法
              （如 PID、矩阵卷积）的严谨性，更看重它们在真实物理世界中的落地与执行。
            </p>
            <p>
              在工程实践中，我注重底层理解与系统思维。无论是 STM32 裸机开发还是树莓派上
              的视觉应用，我都致力于打通从硬件寄存器到上层算法的完整链路。
            </p>
            <p>
              在生活中，我也将这种"优化算法"应用于自身——从英语能力的提升到个人体态、
              神态的日常改善，始终保持对自我成长的极致追求，并为未来的考研深造积蓄力量。
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="right">
          <div className="about__timeline">
            <h2 className="about__heading">经历</h2>
            <div className="about__timeline-list">
              {experience.map((item, i) => (
                <ScrollReveal key={item.company} delay={i * 0.12}>
                  <Card className="about__timeline-card">
                    <CardBody>
                      <span className="about__period">{item.period}</span>
                      <h3 className="about__role">{item.role}</h3>
                      <span className="about__company">{item.company}</span>
                      <p className="about__desc">{item.description}</p>
                    </CardBody>
                  </Card>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </section>
    </main>
  );
}
