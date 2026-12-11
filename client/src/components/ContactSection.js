import React, { useRef, useState } from 'react';
import axios from 'axios';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faCircleCheck,
  faCircleExclamation,
  faDownload,
  faEnvelope,
  faGlobe,
  faLocationDot,
  faPaperPlane,
  faPhone,
} from '@fortawesome/free-solid-svg-icons';
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { PROFILE } from '../data/portfolioData';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validateField = (fieldName, value) => {
  const trimmed = value.trim();
  if (fieldName === 'name') {
    if (!trimmed) return 'Please enter your full name.';
    if (trimmed.length < 2) return 'Full name must be at least 2 characters.';
    return '';
  }
  if (fieldName === 'email') {
    if (!trimmed) return 'Please enter your email address.';
    if (!EMAIL_REGEX.test(trimmed)) return 'Enter an email address in the format you@example.com.';
    return '';
  }
  if (fieldName === 'subject') {
    if (!trimmed) return 'Please enter a subject for your message.';
    if (trimmed.length < 3) return 'Subject must be at least 3 characters.';
    return '';
  }
  if (fieldName === 'question') {
    if (!trimmed) return 'Please enter your message.';
    if (trimmed.length < 10) return 'Message must be at least 10 characters.';
    return '';
  }
  return '';
};

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    question: '',
  });
  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: '', text: '' });
  const [isLoading, setIsLoading] = useState(false);

  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const subjectRef = useRef(null);
  const questionRef = useRef(null);

  const fieldRefs = {
    name: nameRef,
    email: emailRef,
    subject: subjectRef,
    question: questionRef,
  };

  const baseURL =
    typeof window !== 'undefined' && window.location.hostname === 'localhost'
      ? 'http://localhost:3001/user'
      : `${typeof window !== 'undefined' ? window.location.protocol : 'https:'}//personalportfolio-server.onrender.com/user`;

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    }
    if (status.text) {
      setStatus({ type: '', text: '' });
    }
  };

  const handleBlur = (event) => {
    const { name, value } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const nextErrors = {
      name: validateField('name', formData.name),
      email: validateField('email', formData.email),
      subject: validateField('subject', formData.subject),
      question: validateField('question', formData.question),
    };

    setTouched({ name: true, email: true, subject: true, question: true });
    setErrors(nextErrors);

    const firstInvalidKey = ['name', 'email', 'subject', 'question'].find(
      (key) => Boolean(nextErrors[key])
    );

    if (firstInvalidKey) {
      fieldRefs[firstInvalidKey]?.current?.focus();
      setStatus({
        type: 'error',
        text: 'Please review the highlighted fields before sending your message.',
      });
      return;
    }

    setIsLoading(true);
    setStatus({ type: '', text: '' });

    try {
      await axios.post(`${baseURL}/sendmail`, {
        name: formData.name.trim(),
        email: formData.email.trim(),
        subject: formData.subject.trim(),
        question: formData.question.trim(),
      });

      setStatus({
        type: 'success',
        text: 'Your message has been sent successfully! I will get back to you soon.',
      });
      setFormData({ name: '', email: '', subject: '', question: '' });
      setTouched({});
      setErrors({});
    } catch (error) {
      const serverError =
        error?.response?.data?.error ||
        (typeof error?.response?.data === 'string' ? error.response.data : '') ||
        'Unable to send your message right now. Please try again or email amanbhatt199916@gmail.com directly.';
      setStatus({
        type: 'error',
        text: serverError,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="contact" className="portfolio-section" tabIndex={-1}>
      <div className="section-container">
        <div className="section-header" data-reveal="up">
          <span className="section-eyebrow">Get In Touch</span>
          <h2 className="section-title">Contact Me</h2>
          <p className="section-subtitle">
            Reach out for Frontend Engineer, Full-Stack Developer, or freelance web project inquiries.
          </p>
        </div>

        <div className="contact-layout" data-reveal="up">
          <div className="contact-info-column">
            <div className="contact-details-card">
              <h3 className="contact-card-title">Direct Contact Information</h3>
              <ul className="contact-detail-list">
                <li>
                  <FontAwesomeIcon icon={faEnvelope} aria-hidden="true" />
                  <div>
                    <span className="contact-label">Email</span>
                    <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
                  </div>
                </li>
                <li>
                  <FontAwesomeIcon icon={faPhone} aria-hidden="true" />
                  <div>
                    <span className="contact-label">Phone</span>
                    <a href={PROFILE.phoneHref}>{PROFILE.phone}</a>
                  </div>
                </li>
                <li>
                  <FontAwesomeIcon icon={faLocationDot} aria-hidden="true" />
                  <div>
                    <span className="contact-label">Location</span>
                    <span>{PROFILE.location}</span>
                  </div>
                </li>
                <li>
                  <FontAwesomeIcon icon={faLinkedin} aria-hidden="true" />
                  <div>
                    <span className="contact-label">LinkedIn</span>
                    <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
                      linkedin.com/in/aman-bhatt-216443306
                    </a>
                  </div>
                </li>
                <li>
                  <FontAwesomeIcon icon={faGithub} aria-hidden="true" />
                  <div>
                    <span className="contact-label">GitHub</span>
                    <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">
                      github.com/notfound07
                    </a>
                  </div>
                </li>
                <li>
                  <FontAwesomeIcon icon={faGlobe} aria-hidden="true" />
                  <div>
                    <span className="contact-label">Portfolio</span>
                    <a href={PROFILE.portfolioUrl} target="_blank" rel="noopener noreferrer">
                      personalportfolio-site.onrender.com
                    </a>
                  </div>
                </li>
              </ul>
            </div>

            <div className="contact-availability-card">
              <h3 className="contact-card-title">Availability &amp; Quick Links</h3>
              <p className="contact-availability-text">
                Open to Frontend Engineer, Software Engineer, and Full-Stack Web Developer roles (Remote &amp; Delhi NCR), as well as freelance web projects.
              </p>
              <div className="contact-quick-actions">
                <a className="btn btn-sm btn-secondary" href={`mailto:${PROFILE.email}`}>
                  <FontAwesomeIcon icon={faEnvelope} aria-hidden="true" />
                  Email Directly
                </a>
                <a
                  className="btn btn-sm btn-outline"
                  href={PROFILE.resumePdf}
                  download="Aman-Bhatt-Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FontAwesomeIcon icon={faDownload} aria-hidden="true" />
                  Download Resume
                </a>
              </div>
            </div>
          </div>

          <div className="contact-form-card">
            <h3 id="contact-form-heading" className="contact-card-title">
              Send a Message
            </h3>

            <form
              className="contact-form"
              aria-labelledby="contact-form-heading"
              onSubmit={handleSubmit}
              noValidate
            >
              <div className="form-field">
                <label htmlFor="contact-name">
                  Full Name <span aria-hidden="true">*</span>
                </label>
                <input
                  ref={nameRef}
                  id="contact-name"
                  className={`form-control${touched.name && errors.name ? ' is-invalid' : ''}`}
                  type="text"
                  name="name"
                  autoComplete="name"
                  value={formData.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Enter your full name"
                  required
                  minLength={2}
                  aria-invalid={touched.name && errors.name ? 'true' : 'false'}
                  aria-describedby={touched.name && errors.name ? 'contact-name-error' : undefined}
                />
                {touched.name && errors.name && (
                  <p id="contact-name-error" className="field-error">
                    <FontAwesomeIcon icon={faCircleExclamation} aria-hidden="true" />
                    <span>{errors.name}</span>
                  </p>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="contact-email">
                  Email Address <span aria-hidden="true">*</span>
                </label>
                <input
                  ref={emailRef}
                  id="contact-email"
                  className={`form-control${touched.email && errors.email ? ' is-invalid' : ''}`}
                  type="email"
                  inputMode="email"
                  name="email"
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  value={formData.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="you@example.com"
                  required
                  aria-invalid={touched.email && errors.email ? 'true' : 'false'}
                  aria-describedby={touched.email && errors.email ? 'contact-email-error' : undefined}
                />
                {touched.email && errors.email && (
                  <p id="contact-email-error" className="field-error">
                    <FontAwesomeIcon icon={faCircleExclamation} aria-hidden="true" />
                    <span>{errors.email}</span>
                  </p>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="contact-subject">
                  Subject <span aria-hidden="true">*</span>
                </label>
                <input
                  ref={subjectRef}
                  id="contact-subject"
                  className={`form-control${touched.subject && errors.subject ? ' is-invalid' : ''}`}
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Project inquiry, job opportunity, or feedback"
                  required
                  minLength={3}
                  aria-invalid={touched.subject && errors.subject ? 'true' : 'false'}
                  aria-describedby={
                    touched.subject && errors.subject ? 'contact-subject-error' : undefined
                  }
                />
                {touched.subject && errors.subject && (
                  <p id="contact-subject-error" className="field-error">
                    <FontAwesomeIcon icon={faCircleExclamation} aria-hidden="true" />
                    <span>{errors.subject}</span>
                  </p>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="contact-message">
                  Message <span aria-hidden="true">*</span>
                </label>
                <textarea
                  ref={questionRef}
                  id="contact-message"
                  className={`form-control form-textarea${
                    touched.question && errors.question ? ' is-invalid' : ''
                  }`}
                  name="question"
                  rows={5}
                  value={formData.question}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Share details about your role, project timeline, or question"
                  required
                  minLength={10}
                  aria-invalid={touched.question && errors.question ? 'true' : 'false'}
                  aria-describedby={
                    touched.question && errors.question ? 'contact-message-error' : undefined
                  }
                />
                {touched.question && errors.question && (
                  <p id="contact-message-error" className="field-error">
                    <FontAwesomeIcon icon={faCircleExclamation} aria-hidden="true" />
                    <span>{errors.question}</span>
                  </p>
                )}
              </div>

              <div aria-live="polite" className="form-status-wrapper">
                {status.text && (
                  <div
                    role={status.type === 'error' ? 'alert' : 'status'}
                    className={`form-status ${status.type === 'success' ? 'is-success' : 'is-error'}`}
                  >
                    <FontAwesomeIcon
                      icon={status.type === 'success' ? faCircleCheck : faCircleExclamation}
                      aria-hidden="true"
                    />
                    <span>{status.text}</span>
                  </div>
                )}
              </div>

              <button
                className="btn btn-primary btn-lg submit-btn"
                type="submit"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <span className="spinner" aria-hidden="true" />
                    <span>Sending Message...</span>
                  </>
                ) : (
                  <>
                    <FontAwesomeIcon icon={faPaperPlane} aria-hidden="true" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
