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

function makeMsg(form) {
  const lines = [
    'Hello JB Pavilion & Cafe,',
    '',
    `Name: ${form.name.trim()}`,
    `Phone: ${form.phone.trim()}`,
    `For: ${form.purpose}`,
  ];
  if (form.preferredDate) lines.push(`Date: ${form.preferredDate}`);
  if (form.preferredTime) lines.push(`Time: ${form.preferredTime}`);
  if (form.message.trim()) lines.push(`Notes: ${form.message.trim()}`);
  return lines.join('\n');
}

export default function VisitBand() {
  const [form, setForm] = useState(INITIAL);
  const [status, setStatus] = useState(null);
  const [copied, setCopied] = useState(false);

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
    const url = `${SITE_DATA.contact.whatsappHref}?text=${encodeURIComponent(makeMsg(form))}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setStatus({ type: 'ok', text: 'Opening WhatsApp with your message ready.', url });
  }

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(SITE_DATA.address.full);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section id="visit" className="cream-band visit-band" aria-labelledby="visit-heading">
      <div className="container visit-grid">
        <div>
          <p className="band-eyebrow">Visit Us</p>
          <h2 id="visit-heading" className="band-title">
            Pull Up After Six.
          </h2>

          <div className="visit-rows">
            <div>
              <span>Address</span>
              <p>
                {SITE_DATA.address.line1}
                <br />
                {SITE_DATA.address.line2}
                <br />
                {SITE_DATA.address.city}
              </p>
              <div className="visit-links">
                <a href={SITE_DATA.links.googleMaps} target="_blank" rel="noopener noreferrer">
                  Google Maps ↗
                </a>
                <button type="button" onClick={copyAddress}>
                  {copied ? 'Copied!' : 'Copy address'}
                </button>
              </div>
            </div>

            <div>
              <span>Hours</span>
              <p>{SITE_DATA.hours.range}</p>
            </div>

            <div>
              <span>Call &amp; Payments</span>
              <div className="phone-stack">
                <a href={SITE_DATA.contact.phoneHref} className="big-num">
                  {SITE_DATA.contact.phoneDisplay}
                </a>
                <a href={SITE_DATA.contact.phone2Href} className="big-num secondary">
                  {SITE_DATA.contact.phone2Display}
                </a>
              </div>
              <p className="sm-note">Google Pay accepted · Plenty of free parking</p>
            </div>
          </div>
        </div>

        <div id="inquire" className="book-sticker">
          <h3>Reserve a Slot or Table</h3>
          <p>Sends straight to our WhatsApp.</p>

          <form onSubmit={handleSubmit} className="b-form" noValidate>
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
              <span>Preferred Window</span>
              <select name="preferredTime" value={form.preferredTime} onChange={handleChange}>
                {SITE_DATA.timeSlots.map((s) => (
                  <option key={s} value={s}>{s}</option>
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
              <div className={status.type === 'ok' ? 'msg ok' : 'msg err'} role="status">
                {status.text}{' '}
                {status.url && (
                  <a href={status.url} target="_blank" rel="noopener noreferrer">
                    Open again
                  </a>
                )}
              </div>
            )}

            <button type="submit" className="btn-pill btn-yellow btn-block btn-lg">
              Send on WhatsApp →
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
