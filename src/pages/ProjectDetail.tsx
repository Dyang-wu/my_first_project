import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getProjectById } from '../data/projects';
import { Button } from '../components/ui/Button';
import { ScrollReveal } from '../components/effects/ScrollReveal';
import './ProjectDetail.css';

const difficultyMap = {
  beginner: { label: '入门', color: '#10b981' },
  intermediate: { label: '进阶', color: '#f59e0b' },
  advanced: { label: '挑战', color: '#ef4444' },
};

export function ProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const project = getProjectById(id ?? '');

  if (!project) {
    return (
      <main className="project-detail">
        <div className="project-detail__notfound">
          <motion.h1 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
            项目未找到
          </motion.h1>
          <p>该项目不存在或已被移除。</p>
          <Link to="/">
            <Button variant="primary">返回首页</Button>
          </Link>
        </div>
      </main>
    );
  }

  const diff = difficultyMap[project.difficulty];

  return (
    <main className="project-detail">
      <ScrollReveal>
        <section className="project-detail__hero">
          <div className="project-detail__header">
            <Link to="/" className="project-detail__back">← 返回项目列表</Link>
            <div className="project-detail__meta">
              <span className="project-detail__difficulty" style={{ color: diff.color, borderColor: diff.color }}>
                {diff.label}
              </span>
              <span className="project-detail__period">{project.period}</span>
            </div>
            <h1 className="project-detail__title">{project.title}</h1>
            <p className="project-detail__subtitle">{project.subtitle}</p>
          </div>
        </section>
      </ScrollReveal>

      <section className="project-detail__content">
        <ScrollReveal direction="left">
          <div className="project-detail__main">
            <h2 className="project-detail__section-title">项目概述</h2>
            {project.fullDescription.map((para, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="project-detail__paragraph"
              >
                {para}
              </motion.p>
            ))}

            <h2 className="project-detail__section-title">技术栈</h2>
            <div className="project-detail__tech-grid">
              {project.techStack.map((tech, i) => (
                <motion.div
                  key={tech.name}
                  className="project-detail__tech-item"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  whileHover={{ scale: 1.08, y: -4 }}
                >
                  <span className="project-detail__tech-icon">{tech.icon}</span>
                  <span className="project-detail__tech-name">{tech.name}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="right">
          <aside className="project-detail__sidebar">
            <div className="project-detail__card">
              <h3 className="project-detail__card-title">项目亮点</h3>
              <ul className="project-detail__highlights">
                {project.highlights.map((h, i) => (
                  <motion.li
                    key={h}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                  >
                    {h}
                  </motion.li>
                ))}
              </ul>
            </div>

            <div className="project-detail__card">
              <h3 className="project-detail__card-title">技术标签</h3>
              <div className="project-detail__tags">
                {project.tags.map((tag) => (
                  <span key={tag} className="project-detail__tag">{tag}</span>
                ))}
              </div>
            </div>

            <div className="project-detail__card">
              <h3 className="project-detail__card-title">快速操作</h3>
              <div className="project-detail__actions">
                <Button variant="primary" fullWidth onClick={() => window.location.href = '/contact'}>
                  项目合作咨询
                </Button>
                <Button variant="secondary" fullWidth onClick={() => window.location.href = '/lab'}>
                  查看技术展厅
                </Button>
              </div>
            </div>
          </aside>
        </ScrollReveal>
      </section>

      <ScrollReveal>
        <div className="project-detail__nav">
          <Link to="/">
            <Button variant="ghost">← 回到项目列表</Button>
          </Link>
          <Link to="/contact">
            <Button variant="primary">联系我</Button>
          </Link>
        </div>
      </ScrollReveal>
    </main>
  );
}
