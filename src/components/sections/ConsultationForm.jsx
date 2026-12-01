import { useState } from 'react';
import { CalendarCheck } from 'lucide-react';
import { formatArea } from '../../utils/estimate.js';
import './ConsultationForm.css';

const EMPTY_FORM = { name: '', phone: '', city: '' };

const FIELDS = [
  { id: 'client-name', key: 'name', label: 'Your Name', type: 'text', placeholder: 'e.g., Rohan Deshmukh', autoComplete: 'name' },
  { id: 'client-phone', key: 'phone', label: 'Phone / WhatsApp', type: 'tel', placeholder: '+91 98XXX XXXXX', autoComplete: 'tel' },
  { id: 'client-city', key: 'city', label: 'City / Location', type: 'text', placeholder: 'Mumbai / Pune / Thane', autoComplete: 'address-level2' },
];

function Field({ field, value, onChange }) {
  return (
    <div>
      <label htmlFor={field.id} className="consult-form__label">
        {field.label}
      </label>
      <input
        id={field.id}
        type={field.type}
        required
        placeholder={field.placeholder}
        autoComplete={field.autoComplete}
        value={value}
        onChange={(e) => onChange(field.key, e.target.value)}
        className="consult-form__input"
      />
    </div>
  );
}

export default function ConsultationForm({ scope, area, estimateRange }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [confirmation, setConfirmation] = useState(null);

  const updateField = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setConfirmation({
      id: Date.now(),
      name: form.name.trim(),
      city: form.city.trim(),
      scope,
      area,
      estimate: estimateRange,
    });
    setForm(EMPTY_FORM);
  };

  const [nameField, phoneField, cityField] = FIELDS;

  return (
    <form className="consult-form" onSubmit={handleSubmit}>
      <h3 className="consult-form__title">Book a Studio Consultation</h3>
      <p className="consult-form__intro">
        Share your details and preferred space size. Our team will walk you through layouts and stage-wise timelines.
      </p>

      <Field field={nameField} value={form.name} onChange={updateField} />

      <div className="consult-form__row">
        <Field field={phoneField} value={form.phone} onChange={updateField} />
        <Field field={cityField} value={form.city} onChange={updateField} />
      </div>

      <button type="submit" className="btn btn--dark consult-form__submit">
        <span>Request Consultation</span>
        <CalendarCheck size={16} aria-hidden="true" />
      </button>

      <div role="status" aria-live="polite">
        {confirmation && (
          <div key={confirmation.id} className="consult-form__confirmation fade-up anim-fast">
            <p className="consult-form__confirmation-title">
              Consultation request noted for {confirmation.name || 'you'}
              {confirmation.city ? ` (${confirmation.city})` : ''}.
            </p>
            <p className="consult-form__confirmation-detail">
              Selected scope: <strong>{confirmation.scope}</strong> • <strong>{formatArea(confirmation.area)}</strong> •
              Approx. <strong className="consult-form__confirmation-estimate">{confirmation.estimate}</strong>. Our
              studio will reach out shortly to schedule Stage 01 discovery.
            </p>
          </div>
        )}
      </div>
    </form>
  );
}
