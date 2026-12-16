import { useState } from 'react'
import './Contact.css'

const contactChannels = [
  {
    label: 'Location',
    value: 'Mumbai, Maharashtra 400101',
    href: null,
  },
  {
    label: 'Phone',
    value: '+91 9833497153',
    href: 'tel:+919833497153',
    copyValue: '+919833497153',
  },
  {
    label: 'Email',
    value: 'abhishekshah15137@gmail.com',
    href: 'mailto:abhishekshah15137@gmail.com',
    copyValue: 'abhishekshah15137@gmail.com',
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/abhishek-gupta-932bb53a1',
    href: 'https://www.linkedin.com/in/abhishek-gupta-932bb53a1/',
    external: true,
  },
  {
    label: 'GitHub',
    value: 'github.com/Abhishek10440',
    href: 'https://github.com/Abhishek10440',
    external: true,
  },
]

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState(null)
  const [copiedField, setCopiedField] = useState(null)

  const handleCopy = async (label, value) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedField(label)
      setTimeout(() => setCopiedField(null), 2000)
    } catch {
      setCopiedField(null)
    }
  }

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setStatus('sending')

    try {
      const payload = new URLSearchParams({
        name: form.name,
        email: form.email,
        message: form.message,
        _subject: `Portfolio enquiry from ${form.name}`,
        _template: 'table',
        _captcha: 'false',
        _replyto: form.email,
      })

      const response = await fetch('https://formsubmit.co/ajax/abhishekshah15137@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          Accept: 'application/json',
        },
        body: payload.toString(),
      })

      if (!response.ok) {
        throw new Error('Message could not be sent')
      }

      setForm({ name: '', email: '', message: '' })
      setStatus('success')
    } catch {
      const mailtoLink = `mailto:abhishekshah15137@gmail.com?subject=${encodeURIComponent(`Portfolio enquiry from ${form.name}`)}&body=${encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)}`
      window.location.href = mailtoLink
      setStatus('fallback')
    }
  }

  return (
    <section id="contact" className="contact-section">
      <div className="section-shell">
        <div className="section-header">
          <p className="section-kicker">Get In Touch</p>
          <h2 className="section-title">Let&apos;s Work Together</h2>
          <p className="section-subtitle">
            Open to Full-Stack, .NET, Shopify, and AI engineering roles as well as
            US/UK agency and SaaS collaborations.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-card">
            <div className="contact-card-head">
              <h3>Direct Contact</h3>
              <p>Reach out directly by email, phone, or social links.</p>
            </div>

            <div className="contact-channels">
              {contactChannels.map((channel) => (
                <div className="contact-channel" key={channel.label}>
                  <div className="channel-row">
                    <div className="channel-info">
                      <span className="channel-label">{channel.label}</span>
                      {channel.href ? (
                        <a
                          href={channel.href}
                          target={channel.external ? '_blank' : undefined}
                          rel={channel.external ? 'noopener noreferrer' : undefined}
                        >
                          {channel.value}
                        </a>
                      ) : (
                        <span className="channel-text">{channel.value}</span>
                      )}
                    </div>

                    {channel.copyValue ? (
                      <button
                        type="button"
                        className="channel-copy-btn"
                        onClick={() => handleCopy(channel.label, channel.copyValue)}
                        aria-label={`Copy ${channel.label.toLowerCase()}`}
                      >
                        {copiedField === channel.label ? 'Copied' : 'Copy'}
                      </button>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>

            <div className="contact-quick-links">
              <a
                href="/Abhishek_Gupta_Resume.pdf"
                download="Abhishek_Gupta_Resume.pdf"
                className="btn btn-ghost"
              >
                Download Resume
              </a>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <label htmlFor="contact-name">Name</label>
            <input
              id="contact-name"
              name="name"
              autoComplete="name"
              placeholder="Your name"
              value={form.name}
              onChange={handleChange}
              required
            />

            <label htmlFor="contact-email">Email</label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="your.email@company.com"
              value={form.email}
              onChange={handleChange}
              required
            />

            <label htmlFor="contact-message">Message</label>
            <textarea
              id="contact-message"
              name="message"
              placeholder="Tell me about your role, project, or collaboration..."
              value={form.message}
              onChange={handleChange}
              rows={5}
              required
            />

            <div className="contact-actions">
              <button type="submit" className="btn" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending...' : 'Send Message'}
              </button>
              <a href="mailto:abhishekshah15137@gmail.com" className="btn btn-ghost">
                Email Directly
              </a>
              <a href="tel:+919833497153" className="btn btn-ghost">
                Call Now
              </a>
            </div>

            <div className="contact-status" role="status" aria-live="polite">
              {status === 'success' && (
                <div className="success">Message sent successfully. Thank you!</div>
              )}
              {status === 'fallback' && (
                <div className="success">
                  Your email client should open with the message ready to send.
                </div>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact
