import { useState, type FormEvent } from 'react';
import { Button } from '../components/ui/Button';
import { FormInput, FormTextarea } from '../components/ui/FormInput';
import { ScrollReveal } from '../components/effects/ScrollReveal';
import { CopyEmail } from '../components/effects/CopyEmail';
import './Contact.css';

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function Contact() {
  const [form, setForm] = useState<FormData>({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  function validate(): FormErrors {
    const errs: FormErrors = {};
    if (!form.name.trim()) errs.name = '请输入姓名';
    if (!form.email.trim()) {
      errs.email = '请输入邮箱';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errs.email = '请输入有效的邮箱地址';
    }
    if (!form.message.trim()) errs.message = '请输入留言内容';
    return errs;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      setSubmitted(true);
    }
  }

  if (submitted) {
    return (
      <main className="contact">
        <div className="contact__success">
          <h1 className="contact__success-title">发送成功！</h1>
          <p>感谢你的留言，我会尽快回复。</p>
          <Button variant="primary" onClick={() => { setSubmitted(false); setForm({ name: '', email: '', subject: '', message: '' }); }}>
            再次留言
          </Button>
        </div>
      </main>
    );
  }

  return (
    <main className="contact">
      <div className="contact__container">
        <div className="contact__info">
          <ScrollReveal direction="left">
            <h1 className="contact__title">联系我</h1>
            <p className="contact__desc">
              有项目合作或交流的想法？填写下方表单，我会在 24 小时内回复你。
            </p>
            <div className="contact__details">
              <div className="contact__detail-item">
                <span className="contact__detail-label">邮箱</span>
                <CopyEmail email="3575856707@qq.com" className="contact__detail-value" />
              </div>
              <div className="contact__detail-item">
                <span className="contact__detail-label">所在地</span>
                <span className="contact__detail-value">中国</span>
              </div>
            </div>
          </ScrollReveal>
        </div>

        <ScrollReveal direction="right" delay={0.15}>
          <form className="contact__form" onSubmit={handleSubmit} noValidate>
            <FormInput
              label="姓名"
              type="text"
              placeholder="你的名字"
              value={form.name}
              onChange={(e) => { setForm({ ...form, name: e.target.value }); if (errors.name) setErrors({ ...errors, name: undefined }); }}
              error={errors.name}
            />
            <FormInput
              label="邮箱"
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={(e) => { setForm({ ...form, email: e.target.value }); if (errors.email) setErrors({ ...errors, email: undefined }); }}
              error={errors.email}
            />
            <FormInput
              label="主题"
              type="text"
              placeholder="想聊点什么？"
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
            />
            <FormTextarea
              label="留言"
              placeholder="说说你的想法..."
              value={form.message}
              onChange={(e) => { setForm({ ...form, message: e.target.value }); if (errors.message) setErrors({ ...errors, message: undefined }); }}
              error={errors.message}
            />
            <Button type="submit" variant="primary" fullWidth>
              发送留言
            </Button>
          </form>
        </ScrollReveal>
      </div>
    </main>
  );
}
