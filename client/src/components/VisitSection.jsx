import { useState } from 'react';
import { SITE_DATA } from '../data/siteData';

const INITIAL = {
  name: '',
  phone: '',
  purpose: SITE_DATA.purposes[0],
  preferredDate: '',
  preferredTime: SITE_DATA.timeSlots[0],
  message: '',
};

function makeMessage(form) {
  const lines = [
    'Hello JB Pavilion & Cafe,',
    '',
    `Name: ${form.name.trim()}`,
    `Phone: ${form.phone.trim()}`,
    `Booking: ${form.purpose}`,
  ];
  if (form.preferredDate) lines.push(`Date: ${form.preferredDate}`);
  if (form.preferredTime) lines.push(`Time: ${form.preferredTime}`);
  if (form.message.trim()) lines.push(`Notes: ${form.message.trim()}`);
  return lines.join('\n');
}

export default function VisitSection() {
  const [form, setForm] = useState(INITIAL);
  const [status, setStatus] = useState(null);
  const [copiedAddr, setCopiedAddr] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    if (status) setStatus(null);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (form.name.trim().length < 2) {
      setStatus({ type: 'err', text: 'Please enter your name.' });
      return;
    }
    if (form.phone.replace(/\D/g, '').length < 10) {
      setStatus({ type: 'err', text: 'Please enter a valid 10-digit mobile number.' });
      return;
    }
    const url = `${SITE_DATA.contact.whatsappHref}?text=${encodeURIComponent(makeMessage(form))}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setStatus({ type: 'ok', text: 'Opening WhatsApp with your request ready.', url });
  }

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(SITE_DATA.address.full);
      setCopiedAddr(true);
      setTimeout(() => setCopiedAddr(false), 2000);
    } catch {
      setCopiedAddr(false);
    }
  }

  return (
    <section id="visit" className="section visit-section" aria-labelledby="visit-heading">
      <div className="container visit-grid">
        <div className="visit-info">
          <p className="eyebrow light">Visit Us</p>
          <h2 id="visit-heading" className="section-title light">
            Drop by any evening after six.
          </h2>
          <p className="body-lead light">
            Easy to reach on the Bhavnagar–Somnath Highway with plenty of free on-site
            parking and wheelchair access.
          </p>

          <div className="info-rows">
            <div className="info-row">
              <span>Address</span>
              <p>
                {SITE_DATA.address.line1}
                <br />
                {SITE_DATA.address.line2}
                <br />
                {SITE_DATA.address.cityLine}
              </p>
              <div className="info-actions">
                <a href={SITE_DATA.links.googleMaps} target="_blank" rel="noopener noreferrer">
                  Get directions ↗
                </a>
                <button type="button" onClick={copyAddress}>
                  {copiedAddr ? 'Copied!' : 'Copy address'}
                </button>
              </div>
            </div>

            <div className="info-row">
              <span>Hours</span>
              <p>{SITE_DATA.hours.range}</p>
            </div>

            <div className="info-row">
              <span>Call &amp; Payments</span>
              <p>
                <a href={SITE_DATA.contact.phoneHref} className="phone-big">
                  {SITE_DATA.contact.phoneDisplay}
                </a>
              </p>
              <small>Google Pay accepted · On-site parking free</small>
            </div>
          </div>
        </div>

        <div id="inquire" className="booking-card">
          <h3>Reserve a slot or table</h3>
          <p className="booking-sub">
            Pick your activity and time window — we&apos;ll confirm on WhatsApp.
          </p>

          <form onSubmit={handleSubmit} className="booking-form" noValidate>
            <div className="two-col">
              <label className="field">
                <span>Name</span>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  autoComplete="name"
                />
              </label>
              <label className="field">
                <span>Mobile</span>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="10-digit number"
                  autoComplete="tel"
                />
              </label>
            </div>

            <div className="two-col">
              <label className="field">
                <span>For</span>
                <select name="purpose" value={form.purpose} onChange={handleChange}>
                  {SITE_DATA.purposes.map((p) => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
              </label>
              <label className="field">
                <span>Date</span>
                <input
                  type="date"
                  name="preferredDate"
                  value={form.preferredDate}
                  onChange={handleChange}
                />
              </label>
            </div>

            <label className="field">
              <span>Time Window</span>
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
                rows={2}
                value={form.message}
                onChange={handleChange}
                placeholder="Group size or special request..."
              />
            </label>

            {status && (
              <div className={status.type === 'ok' ? 'form-note ok' : 'form-note err'} role="status">
                {status.text}{' '}
                {status.url && (
                  <a href={status.url} target="_blank" rel="noopener noreferrer">
                    Open again
                  </a>
                )}
              </div>
            )}

            <button type="submit" className="btn btn-accent btn-block">
              Send on WhatsApp
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
