import { useEffect, useId, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { useLanguage } from '../../i18n/LanguageContext';
import type { EnquiryType } from '../../i18n/content';
import { siteConfig } from '../../config/site';
import {
  MESSAGE_LIMIT,
  emptyEnquiry,
  formatEnquiry,
  submitEnquiry,
  validateEnquiry,
  whatsappLink,
  type EnquiryErrors,
  type EnquiryValues,
} from '../../lib/enquiry';
import { Icon } from '../brand/Icon';
import type { ProductInterest } from '../Flavours/FlavourCard';

type Status = 'idle' | 'sending' | 'done';

const ENQUIRY_TYPES: EnquiryType[] = ['shop', 'order', 'event', 'other'];

interface ContactFormProps {
  /** Pre-selects a product when a visitor clicks "Ask about this" on a card. */
  interest: { product: ProductInterest; nonce: number } | null;
}

export function ContactForm({ interest }: ContactFormProps) {
  const { t } = useLanguage();
  const c = t.contact;
  const uid = useId();
  const fieldId = (name: string) => `${uid}-${name}`;

  const [values, setValues] = useState<EnquiryValues>(emptyEnquiry);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [networkError, setNetworkError] = useState(false);
  const [copied, setCopied] = useState(false);
  const successRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (!interest) return;
    setValues((v) => ({ ...v, products: { ...v.products, [interest.product]: true } }));
    setStatus('idle');
  }, [interest]);

  // Re-validate in the active language once the visitor has attempted to submit.
  useEffect(() => {
    setErrors((prev) => (Object.keys(prev).length ? validateEnquiry(values, c.errors) : prev));
  }, [c.errors, values]);

  useEffect(() => {
    if (status === 'done') successRef.current?.focus();
  }, [status]);

  const update =
    <K extends 'name' | 'phone' | 'quantity' | 'message'>(key: K) =>
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setValues((v) => ({ ...v, [key]: e.target.value }));

  const toggleProduct = (key: keyof EnquiryValues['products']) =>
    setValues((v) => ({ ...v, products: { ...v.products, [key]: !v.products[key] } }));

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validateEnquiry(values, c.errors);
    setErrors(found);
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[data-field="${firstInvalid}"]`)?.focus();
      return;
    }

    setStatus('sending');
    setNetworkError(false);
    try {
      await submitEnquiry(values);
    } catch {
      setNetworkError(true);
    }
    setStatus('done');
  }

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(formatEnquiry(values, c));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  function reset() {
    setValues(emptyEnquiry);
    setErrors({});
    setStatus('idle');
    setCopied(false);
  }

  if (status === 'done') {
    const text = formatEnquiry(values, c);
    const wa = whatsappLink(text);
    return (
      <div className="enquiry enquiry--done" ref={successRef} tabIndex={-1} role="status" aria-live="polite">
        <span className="enquiry__badge" aria-hidden="true">
          <Icon name="check" size={34} />
        </span>
        <h3>{c.success.title}</h3>
        {networkError && <p className="enquiry__warning">{c.errors.network}</p>}
        <p>{c.success.body}</p>
        <pre className="enquiry__preview">{text}</pre>
        <div className="enquiry__actions">
          {wa && (
            <a className="btn" href={wa} target="_blank" rel="noopener noreferrer">
              <Icon name="whatsapp" size={20} />
              {c.success.whatsapp}
            </a>
          )}
          <a className={`btn ${wa ? 'btn--blue' : ''}`} href={siteConfig.instagramUrl} target="_blank" rel="noopener noreferrer">
            <Icon name="instagram" size={20} />
            {c.success.instagram}
          </a>
          <button type="button" className="btn btn--outline" onClick={copyMessage}>
            {copied ? c.success.copied : c.success.copy}
          </button>
        </div>
        <button type="button" className="enquiry__reset" onClick={reset}>
          {c.success.again}
        </button>
      </div>
    );
  }

  const errorProps = (key: keyof EnquiryErrors) =>
    errors[key] ? { 'aria-invalid': true as const, 'aria-describedby': fieldId(`${key}-error`) } : {};

  return (
    <form ref={formRef} className="enquiry" noValidate onSubmit={handleSubmit}>
      <div className="enquiry__row">
        <div className="field">
          <label htmlFor={fieldId('name')}>
            {c.form.name} <span className="field__req">*</span>
          </label>
          <input
            id={fieldId('name')}
            data-field="name"
            name="name"
            autoComplete="name"
            value={values.name}
            onChange={update('name')}
            required
            {...errorProps('name')}
          />
          {errors.name && <p id={fieldId('name-error')} className="field__error">{errors.name}</p>}
        </div>

        <div className="field">
          <label htmlFor={fieldId('phone')}>
            {c.form.phone} <span className="field__req">*</span>
          </label>
          <input
            id={fieldId('phone')}
            data-field="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            dir="ltr"
            placeholder="07X XXX XXXX"
            value={values.phone}
            onChange={update('phone')}
            required
            {...errorProps('phone')}
          />
          {errors.phone ? (
            <p id={fieldId('phone-error')} className="field__error">{errors.phone}</p>
          ) : (
            <p className="field__hint">{c.form.phoneHint}</p>
          )}
        </div>
      </div>

      <fieldset className="field">
        <legend>{c.form.type}</legend>
        <div className="chips">
          {ENQUIRY_TYPES.map((type) => (
            <label key={type} className="chip">
              <input
                type="radio"
                name="type"
                value={type}
                checked={values.type === type}
                onChange={() => setValues((v) => ({ ...v, type }))}
              />
              <span>{c.form.types[type]}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="enquiry__row">
        <fieldset className="field" {...errorProps('products')}>
          <legend>
            {c.form.products} <span className="field__req">*</span>
          </legend>
          <div className="chips">
            {(['croissants', 'cupcakes'] as const).map((key, i) => (
              <label key={key} className="chip chip--check">
                <input
                  type="checkbox"
                  data-field={i === 0 ? 'products' : undefined}
                  checked={values.products[key]}
                  onChange={() => toggleProduct(key)}
                />
                <span>
                  <Icon name="check" size={16} />
                  {c.form.productOptions[key]}
                </span>
              </label>
            ))}
          </div>
          {errors.products && <p id={fieldId('products-error')} className="field__error">{errors.products}</p>}
        </fieldset>

        <div className="field">
          <label htmlFor={fieldId('quantity')}>
            {c.form.quantity} <span className="field__opt">({c.form.quantityHint})</span>
          </label>
          <input id={fieldId('quantity')} name="quantity" inputMode="numeric" placeholder="24" value={values.quantity} onChange={update('quantity')} />
        </div>
      </div>

      <div className="field">
        <label htmlFor={fieldId('message')}>{c.form.message}</label>
        <textarea
          id={fieldId('message')}
          data-field="message"
          name="message"
          rows={4}
          placeholder={c.form.messagePlaceholder}
          value={values.message}
          onChange={update('message')}
          {...errorProps('message')}
        />
        <div className="field__meta">
          {errors.message ? <p id={fieldId('message-error')} className="field__error">{errors.message}</p> : <span />}
          <span className={values.message.length > MESSAGE_LIMIT ? 'field__count field__count--over' : 'field__count'}>
            {values.message.length}/{MESSAGE_LIMIT}
          </span>
        </div>
      </div>

      <button type="submit" className="btn enquiry__submit" disabled={status === 'sending'}>
        {status === 'sending' ? c.form.sending : c.form.submit}
        <Icon name="arrow" size={20} />
      </button>
    </form>
  );
}
