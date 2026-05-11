import { Link } from 'react-router-dom';
import './Footer.css';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__inner">
        <span className="footer__copyright">
          &copy; {currentYear} 吴端阳. All rights reserved.
        </span>
        <div className="footer__social">
          <a href="mailto:3575856707@qq.com" className="footer__social-link" title="邮箱" aria-label="发送邮件">
            ✉
          </a>
          <a href="https://github.com/Dyang-wu" className="footer__social-link" title="GitHub" target="_blank" rel="noopener noreferrer" aria-label="GitHub 主页">
            ⌂
          </a>
        </div>
        <nav className="footer__links">
          <Link to="/" className="footer__link">首页</Link>
          <Link to="/about" className="footer__link">关于我</Link>
          <Link to="/contact" className="footer__link">联系我</Link>
        </nav>
      </div>
    </footer>
  );
}
