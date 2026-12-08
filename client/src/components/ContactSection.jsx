import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AlertCircle, CheckCircle2, Github, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react';
import { MagneticButton, SplitText } from './MotionPrimitives';

const INQUIRY_TYPES = [
  'Freelance Project',
  'Full-Time Role',
  'Collaboration',
  'General Hello'
];

export default function ContactSection({ profile, onMessageSent }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    inquiryType: 'Freelance Project',
    message: '',
    companyWebsite: ''
  });
  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState(null);

  const validateField = (fieldName, value) => {
    const trimmed = String(value ?? '').trim();
    if (fieldName === 'name' && trimmed.length < 2) {
      return 'Please enter at least 2 characters for your name.';
    }
    if (fieldName === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      return 'Please enter a valid email address (e.g. name@domain.com).';
    }
    if (fieldName === 'subject' && trimmed.length < 2) {
      return 'Please add a short subject line.';
    }
    if (fieldName === 'message' && trimmed.length < 10) {
      return 'Please write a message of at least 10 characters.';
    }
    return '';
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      const nextErr = validateField(name, value);
      if (!nextErr) {
        setErrors((prev) => {
          const copy = { ...prev };
          delete copy[name];
          return copy;
        });
      }
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const err = validateField(name, value);
    setErrors((prev) => {
      const copy = { ...prev };
      if (err) copy[name] = err;
      else delete copy[name];
      return copy;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitState(null);

    const fieldsToCheck = ['name', 'email', 'subject', 'message'];
    const nextErrors = {};
    for (const key of fieldsToCheck) {
      const err = validateField(key, formData[key]);
      if (err) nextErrors[key] = err;
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setTouched({ name: true, email: true, subject: true, message: true });
      const firstInvalidKey = fieldsToCheck.find((k) => nextErrors[k]);
      if (firstInvalidKey) {
        document.getElementById(`contact-${firstInvalidKey}`)?.focus();
      }
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.error || 'Could not deliver message.');
      }

      setSubmitState({
        type: 'success',
        text: result.message || 'Thank you! Your message has been received.'
      });
      setFormData({
        name: '',
        email: '',
        subject: '',
        inquiryType: 'Freelance Project',
        message: '',
        companyWebsite: ''
      });
      setTouched({});
      setErrors({});
      if (onMessageSent) onMessageSent();
    } catch (err) {
      setSubmitState({
        type: 'error',
        text: err.message || 'Something went wrong while sending your message.'
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section-block container" aria-labelledby="contact-heading">
      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ type: 'spring', stiffness: 220, damping: 24 }}
      >
        <span className="section-eyebrow">
          <Mail size={14} aria-hidden="true" />
          Let&apos;s Connect
        </span>
        <h2 id="contact-heading" className="section-title">
          <SplitText text="Have a bold product or role in mind? Let's build it." />
        </h2>
        <p className="section-subtitle">
          Messages submit straight to the Express API and persist into MongoDB.
        </p>
      </motion.div>

      <div className="contact-grid">
        <motion.aside
          className="contact-card"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ type: 'spring', stiffness: 220, damping: 24 }}
        >
          <h3 style={{ marginTop: 0, fontFamily: 'var(--font-display)', fontSize: '1.45rem' }}>
            Direct Channels
          </h3>
          <p style={{ color: 'var(--text-muted)' }}>
            Seeking entry-level Software Developer &amp; Full-Stack Developer roles. Reach out directly from Mumbai or remotely worldwide.
          </p>

          <div style={{ display: 'grid', gap: '0.75rem', marginTop: '1.4rem' }}>
            {[
              {
                href: profile?.socials?.email || 'mailto:rudradabhi29@gmail.com',
                icon: Mail,
                label: profile?.email || 'rudradabhi29@gmail.com',
                external: false
              },
              {
                href: `tel:${(profile?.phone || '+917400399356').replace(/\s+/g, '')}`,
                icon: Phone,
                label: profile?.phone || '+91 7400399356',
                external: false
              },
              {
                href: profile?.socials?.github || 'https://github.com/rudradabhi19',
                icon: Github,
                label: 'github.com/rudradabhi19',
                external: true
              },
              {
                href: profile?.socials?.linkedin || 'https://www.linkedin.com/in/rudradabhi',
                icon: Linkedin,
                label: 'linkedin.com/in/rudradabhi',
                external: true
              }
            ].map((item) => {
              const Icon = item.icon;
              return (
                <motion.a
                  key={item.label}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noreferrer' : undefined}
                  className="icon-btn"
                  whileHover={{ x: 5, scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: 'spring', stiffness: 380, damping: 24 }}
                >
                  <Icon size={16} color="var(--accent-primary)" aria-hidden="true" />
                  <span>{item.label}</span>
                </motion.a>
              );
            })}
            <div className="icon-btn" style={{ cursor: 'default' }}>
              <MapPin size={16} color="var(--accent-primary)" aria-hidden="true" />
              <span>{profile?.location || 'Mumbai, India'}</span>
            </div>
          </div>
        </motion.aside>

        <motion.form
          className="contact-form-card"
          action="/api/contact"
          method="POST"
          aria-labelledby="contact-form-title"
          onSubmit={handleSubmit}
          noValidate
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ type: 'spring', stiffness: 220, damping: 24, delay: 0.08 }}
        >
          <h3 id="contact-form-title" style={{ marginTop: 0, fontFamily: 'var(--font-display)', fontSize: '1.45rem' }}>
            Send a Message
          </h3>

          {/* Accessible honeypot field */}
          <div aria-hidden="true" className="visually-hidden">
            <label htmlFor="companyWebsite">Company Website</label>
            <input
              id="companyWebsite"
              name="companyWebsite"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={formData.companyWebsite}
              onChange={handleChange}
            />
          </div>

          <div className="field-group">
            <label htmlFor="contact-name">
              Full Name <span aria-hidden="true">*</span>
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              className="form-control"
              autoComplete="name"
              enterKeyHint="next"
              required
              minLength={2}
              value={formData.name}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={touched.name && Boolean(errors.name)}
              aria-describedby={errors.name ? 'contact-name-error' : undefined}
            />
            <AnimatePresence>
              {touched.name && errors.name && (
                <motion.span
                  id="contact-name-error"
                  className="field-error"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                >
                  <AlertCircle size={14} aria-hidden="true" />
                  {errors.name}
                </motion.span>
              )}
            </AnimatePresence>
          </div>

          <div className="field-group">
            <label htmlFor="contact-email">
              Email Address <span aria-hidden="true">*</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              className="form-control"
              autoComplete="email"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              enterKeyHint="next"
              required
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={touched.email && Boolean(errors.email)}
              aria-describedby={errors.email ? 'contact-email-error' : undefined}
            />
            <AnimatePresence>
              {touched.email && errors.email && (
                <motion.span
                  id="contact-email-error"
                  className="field-error"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                >
                  <AlertCircle size={14} aria-hidden="true" />
                  {errors.email}
                </motion.span>
              )}
            </AnimatePresence>
          </div>

          <fieldset className="radio-group">
            <legend>Inquiry Type</legend>
            <div className="radio-options">
              {INQUIRY_TYPES.map((type) => (
                <label key={type} className="radio-option">
                  <input
                    type="radio"
                    name="inquiryType"
                    value={type}
                    checked={formData.inquiryType === type}
                    onChange={handleChange}
                  />
                  <span>{type}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="field-group">
            <label htmlFor="contact-subject">
              Subject <span aria-hidden="true">*</span>
            </label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              className="form-control"
              enterKeyHint="next"
              required
              minLength={2}
              value={formData.subject}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={touched.subject && Boolean(errors.subject)}
              aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
            />
            <AnimatePresence>
              {touched.subject && errors.subject && (
                <motion.span
                  id="contact-subject-error"
                  className="field-error"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                >
                  <AlertCircle size={14} aria-hidden="true" />
                  {errors.subject}
                </motion.span>
              )}
            </AnimatePresence>
          </div>

          <div className="field-group">
            <label htmlFor="contact-message">
              Message <span aria-hidden="true">*</span>
            </label>
            <span id="contact-message-hint" className="field-hint">
              Minimum 10 characters — share your timeline, project goals, or role details.
            </span>
            <textarea
              id="contact-message"
              name="message"
              className="form-control"
              required
              minLength={10}
              value={formData.message}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={touched.message && Boolean(errors.message)}
              aria-describedby={
                errors.message ? 'contact-message-hint contact-message-error' : 'contact-message-hint'
              }
            />
            <AnimatePresence>
              {touched.message && errors.message && (
                <motion.span
                  id="contact-message-error"
                  className="field-error"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                >
                  <AlertCircle size={14} aria-hidden="true" />
                  {errors.message}
                </motion.span>
              )}
            </AnimatePresence>
          </div>

          <MagneticButton
            type="submit"
            className="btn btn--primary"
            disabled={submitting}
            strength={0.16}
            style={{ width: '100%' }}
          >
            <Send size={16} aria-hidden="true" />
            <span>{submitting ? 'Sending to MongoDB...' : 'Send Message'}</span>
          </MagneticButton>

          <div role="status" aria-live="polite">
            <AnimatePresence>
              {submitState && (
                <motion.div
                  className={`form-status ${submitState.type === 'success' ? 'form-status--success' : 'form-status--error'
                    }`}
                  initial={{ opacity: 0, y: 10, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                >
                  {submitState.type === 'success' ? (
                    <CheckCircle2 size={18} aria-hidden="true" />
                  ) : (
                    <AlertCircle size={18} aria-hidden="true" />
                  )}
                  <span>{submitState.text}</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.form>
      </div>
    </section>
  );
}
