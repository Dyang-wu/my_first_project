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
        <nav className="footer__links">
          <Link to="/" className="footer__link">首页</Link>
          <Link to="/about" className="footer__link">关于我</Link>
          <Link to="/contact" className="footer__link">联系我</Link>
        </nav>
      </div>
    </footer>
  );
}
