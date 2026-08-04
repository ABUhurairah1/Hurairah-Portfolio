import { useId, useState, type FormEvent } from 'react';
import { site } from '@/data/site';
import { Select } from '@/components/ui/Select';
import {
  submitContactForm,
  validateContact,
  type ContactErrors,
  type ContactPayload,
} from '@/utils/contact';

const INTERESTS = [
  { value: 'web-development', label: 'Web / Mobile Application' },
  { value: 'ai-systems', label: 'AI System (RAG, chatbot, voice agent)' },
  { value: 'integrations', label: 'Integrations & Deployment' },
  { value: 'consulting', label: 'Technical Consulting' },
];

const BUDGETS = [
  { value: 'under-1k', label: 'Under $1,000' },
  { value: '1k-5k', label: '$1,000 – $5,000' },
  { value: '5k-15k', label: '$5,000 – $15,000' },
  { value: '15k-plus', label: '$15,000+' },
];

const EMPTY: ContactPayload = {
  name: '',
  email: '',
  interest: '',
  budget: '',
  message: '',
};

/**
 * The template's version was presentational only: no `action`, no `method`, no
 * `name` on any input, "Project details" was an `<input>` rather than a
 * `<textarea>`, and both selects were `<div>`s with no underlying control.
 * Nothing it collected could ever have been submitted.
 *
 * This is a controlled form with real names, inline validation,
 * `aria-invalid` / `aria-describedby`, a honeypot, and a pluggable endpoint.
 * The template's `.tf-lable` typo class is kept so the styling still applies.
 */
export function ContactForm() {
  const [values, setValues] = useState<ContactPayload>(EMPTY);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [formError, setFormError] = useState('');
  const baseId = useId();

  const setField = <K extends keyof ContactPayload>(key: K, value: ContactPayload[K]) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Honeypot: real people leave this hidden field empty.
    const trap = new FormData(event.currentTarget).get('company');
    if (typeof trap === 'string' && trap.length > 0) {
      setStatus('sent');
      return;
    }

    const found = validateContact(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const firstKey = Object.keys(found)[0];
      document.getElementById(`${baseId}-${firstKey}`)?.focus();
      return;
    }

    setStatus('sending');
    const result = await submitContactForm(values);

    if (result.ok) {
      setStatus('sent');
      setValues(EMPTY);
      setFormError('');
    } else {
      setStatus('error');
      setFormError(result.error);
    }
  };

  const describedBy = (field: keyof ContactPayload) =>
    errors[field] ? `${baseId}-${field}-error` : undefined;

  return (
    <form className="form-cta" onSubmit={handleSubmit} noValidate>
      <div className="form-content">
        <div className="tf-grid-layout sm-col-2">
          <fieldset className="tf-field">
            <input
              className="tf-input"
              id={`${baseId}-name`}
              name="name"
              type="text"
              placeholder=" "
              autoComplete="name"
              required
              value={values.name}
              onChange={(event) => setField('name', event.target.value)}
              aria-invalid={errors.name ? true : undefined}
              aria-describedby={describedBy('name')}
            />
            <label className="tf-lable" htmlFor={`${baseId}-name`}>
              Name <span className="text-primary">*</span>
            </label>
            {errors.name && (
              <p className="field-error text-body-3" id={`${baseId}-name-error`} role="alert">
                {errors.name}
              </p>
            )}
          </fieldset>

          <fieldset className="tf-field">
            <input
              className="tf-input"
              id={`${baseId}-email`}
              name="email"
              type="email"
              placeholder=" "
              autoComplete="email"
              required
              value={values.email}
              onChange={(event) => setField('email', event.target.value)}
              aria-invalid={errors.email ? true : undefined}
              aria-describedby={describedBy('email')}
            />
            <label className="tf-lable" htmlFor={`${baseId}-email`}>
              Email <span className="text-primary">*</span>
            </label>
            {errors.email && (
              <p className="field-error text-body-3" id={`${baseId}-email-error`} role="alert">
                {errors.email}
              </p>
            )}
          </fieldset>
        </div>

        <div className="tf-grid-layout sm-col-2">
          <Select
            name="interest"
            label="Select an option"
            placeholder="You are interested in"
            options={INTERESTS}
            value={values.interest}
            onChange={(value) => setField('interest', value)}
            required
            error={errors.interest}
          />
          <Select
            name="budget"
            label="Select your budget"
            placeholder="Budget in USD"
            options={BUDGETS}
            value={values.budget}
            onChange={(value) => setField('budget', value)}
            required
            error={errors.budget}
          />
        </div>

        <fieldset className="tf-field">
          {/* `rounded-0` cancels the 32px radius the stylesheet puts on every
              textarea. With only a bottom border to round, that radius curls
              the underline up at both ends into a U instead of matching the
              straight rule under the inputs. The template does the same. */}
          <textarea
            className="tf-input rounded-0"
            id={`${baseId}-message`}
            name="message"
            rows={4}
            placeholder=" "
            required
            value={values.message}
            onChange={(event) => setField('message', event.target.value)}
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={describedBy('message')}
          />
          <label className="tf-lable" htmlFor={`${baseId}-message`}>
            Project details <span className="text-primary">*</span>
          </label>
          {errors.message && (
            <p className="field-error text-body-3" id={`${baseId}-message-error`} role="alert">
              {errors.message}
            </p>
          )}
        </fieldset>

        {/* Honeypot — hidden from people, tempting to bots. */}
        <div className="visually-hidden" aria-hidden="true">
          <label htmlFor={`${baseId}-company`}>Company (leave blank)</label>
          <input
            id={`${baseId}-company`}
            name="company"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>
      </div>

      <div className="form-action">
        <button type="submit" className="tf-btn" disabled={status === 'sending'}>
          <span className="text-caption">
            {status === 'sending' ? 'SENDING…' : 'SUBMIT MESSAGE'}
          </span>
        </button>
        <p className="text-body-1">
          say hello -{' '}
          <a href={`mailto:${site.email}`} className="text-primary">
            {site.email}
          </a>
        </p>
      </div>

      <p className="form-status text-body-1" role="status" aria-live="polite">
        {status === 'sent' && 'Thanks — your message is on its way. I’ll be in touch shortly.'}
        {status === 'error' && formError}
      </p>
    </form>
  );
}
