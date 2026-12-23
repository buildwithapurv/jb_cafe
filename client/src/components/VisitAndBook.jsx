import { useState } from 'react';
import { SITE_DATA } from '../data/siteData';

const INITIAL_FORM = {
  name: '',
  phone: '',
  purpose: SITE_DATA.purposes[0],
  preferredDate: '',
  preferredTime: SITE_DATA.timeSlots[0],
  message: '',
};

function buildWhatsAppMessage(form) {
  const lines = [
    'Hello JB Pavilion & Cafe,',
    '',
    `Name: ${form.name.trim()}`,
    `Phone: ${form.phone.trim()}`,
    `Inquiry: ${form.purpose}`,
  ];
  if (form.preferredDate) lines.push(`Date: ${form.preferredDate}`);
  if (form.preferredTime) lines.push(`Time: ${form.preferredTime}`);
  if (form.message.trim()) lines.push(`Notes: ${form.message.trim()}`);
  return lines.join('\n');
}

export default function VisitAndBook() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [feedback, setFeedback] = useState(null);
  const [copiedAddr, setCopiedAddr] = useState(false);
  const [copiedMsg, setCopiedMsg] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (feedback) setFeedback(null);
    if (copiedMsg) setCopiedMsg(false);
  }

  function validate() {
    if (form.name.trim().length < 2) return 'Please enter your name.';
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 15) {
      return 'Please enter a valid 10-digit mobile number.';
    }
    return null;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const err = validate();
    if (err) {
      setFeedback({ type: 'error', text: err });
      return;
    }
    const url = `${SITE_DATA.contact.whatsappHref}?text=${encodeURIComponent(buildWhatsAppMessage(form))}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setFeedback({
      type: 'success',
      text: 'Opening WhatsApp with your inquiry pre-filled.',
      whatsappUrl: url,
    });
  }

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(SITE_DATA.address.full);
      setCopiedAddr(true);
      setTimeout(() => setCopiedAddr(false), 2200);
    } catch {
      setCopiedAddr(false);
    }
  }

  async function copyMessage() {
    const err = validate();
    if (err) {
      setFeedback({ type: 'error', text: err });
      return;
    }
    try {
      await navigator.clipboard.writeText(buildWhatsAppMessage(form));
      setCopiedMsg(true);
      setFeedback({
        type: 'success',
        text: 'Message copied. Send it on WhatsApp or SMS to +91 97376 67232.',
      });
    } catch {
      setFeedback({
        type: 'error',
        text: 'Could not copy automatically. Use the Send on WhatsApp button.',
      });
    }
  }

  return (
    <section id="visit" className="section band-paper" aria-labelledby="visit-heading">
      <div className="container visit-book-grid">
        <div className="visit-col">
          <h2 id="visit-heading" className="section-title">
            Visit Us
          </h2>
          <p className="block-sub">
            Easy access right off Budhel Bypass with parking on-site.
          </p>

          <dl className="visit-list">
            <div>
              <dt>Address</dt>
              <dd>
                <strong>{SITE_DATA.address.line1}</strong>
                <br />
                {SITE_DATA.address.line2}
                <br />
                {SITE_DATA.address.cityLine}
                <div className="mini-links">
                  <a href={SITE_DATA.links.googleMaps} target="_blank" rel="noopener noreferrer">
                    Google Maps →
                  </a>
                  <button type="button" className="inline-btn" onClick={copyAddress}>
                    {copiedAddr ? 'Copied!' : 'Copy address'}
                  </button>
                </div>
              </dd>
            </div>

            <div>
              <dt>Timings</dt>
              <dd>
                <strong>{SITE_DATA.hours.range}</strong>
                <p className="note-text">{SITE_DATA.hours.note}</p>
              </dd>
            </div>

            <div>
              <dt>Phone</dt>
              <dd>
                <a href={SITE_DATA.contact.phoneHref} className="big-phone">
                  {SITE_DATA.contact.phoneDisplay}
                </a>
                <p className="note-text">{SITE_DATA.coordinates.display}</p>
              </dd>
            </div>

            <div>
              <dt>Social</dt>
              <dd className="mini-links">
                <a href={SITE_DATA.links.instagram} target="_blank" rel="noopener noreferrer">
                  Instagram ({SITE_DATA.links.instagramHandle})
                </a>
                <a href={SITE_DATA.links.facebook} target="_blank" rel="noopener noreferrer">
                  Facebook
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <div id="inquire" className="book-box">
          <div className="book-box-head">
            <h2>Book a Slot / Send Inquiry</h2>
            <p>Send your preferred slot or table request directly on WhatsApp.</p>
          </div>

          <form className="book-form" onSubmit={handleSubmit} noValidate>
            <div className="two-col">
              <label className="field">
                <span>Name *</span>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  autoComplete="name"
                  required
                  maxLength={100}
                />
              </label>

              <label className="field">
                <span>Mobile *</span>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="10-digit number"
                  autoComplete="tel"
                  required
                  maxLength={20}
                />
              </label>
            </div>

            <div className="two-col">
              <label className="field">
                <span>Inquiry Type</span>
                <select name="purpose" value={form.purpose} onChange={handleChange}>
                  {SITE_DATA.purposes.map((p) => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
              </label>

              <label className="field">
                <span>Preferred Date</span>
                <input
                  type="date"
                  name="preferredDate"
                  value={form.preferredDate}
                  onChange={handleChange}
                />
              </label>
            </div>

            <label className="field">
              <span>Preferred Evening Slot</span>
              <select name="preferredTime" value={form.preferredTime} onChange={handleChange}>
                {SITE_DATA.timeSlots.map((slot) => (
                  <option key={slot} value={slot}>{slot}</option>
                ))}
              </select>
            </label>

            <label className="field">
              <span>Notes (optional)</span>
              <textarea
                name="message"
                rows={3}
                value={form.message}
                onChange={handleChange}
                placeholder="Team size, table request, or question..."
                maxLength={600}
              />
            </label>

            {feedback && (
              <div
                className={feedback.type === 'success' ? 'form-msg ok' : 'form-msg err'}
                role="status"
                aria-live="polite"
              >
                {feedback.text}{' '}
                {feedback.whatsappUrl && (
                  <a href={feedback.whatsappUrl} target="_blank" rel="noopener noreferrer">
                    Open again
                  </a>
                )}
              </div>
            )}

            <button type="submit" className="btn btn-crimson btn-block">
              Send on WhatsApp
            </button>

            <div className="form-alt-row">
              <a href={SITE_DATA.contact.phoneHref}>Call directly</a>
              <button type="button" className="inline-btn" onClick={copyMessage}>
                {copiedMsg ? 'Message copied!' : 'Copy message'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
