import { useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { profile } from '../../data/contact';
import {
  EMPTY_CONTACT,
  buildMailto,
  deliverContact,
  validateContact,
  validateField,
  type ContactErrors,
  type ContactValues,
} from '../../utils/contactForm';
import { Button } from '../shared/Button';
import { FormBanner } from '../shared/FormBanner';
import { FormField } from '../shared/FormField';

type Status = 'idle' | 'sending' | 'sent' | 'email-app' | 'failed';
type Field = keyof ContactValues;

const FIELDS: { name: Field; label: string; placeholder: string; type?: string; autoComplete?: string; wide?: boolean }[] = [
  { name: 'name', label: 'Name', placeholder: 'Your name', autoComplete: 'name' },
  { name: 'email', label: 'Email', placeholder: 'name@company.com', type: 'email', autoComplete: 'email' },
  { name: 'subject', label: 'Subject', placeholder: 'What is this about?', wide: true },
  { name: 'message', label: 'Message', placeholder: 'Tell me about the role or project', type: 'textarea', wide: true },
];

export const ContactForm = () => {
  const [values, setValues] = useState<ContactValues>(EMPTY_CONTACT);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [checked, setChecked] = useState<Partial<Record<Field, boolean>>>({});
  const [status, setStatus] = useState<Status>('idle');
  const form = useRef<HTMLFormElement>(null);

  const setFieldError = (field: Field, value: string) =>
    setErrors((current) => ({ ...current, [field]: validateField(field, value) }));

  const handleChange = (field: Field) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { value } = event.target;
    setValues((current) => ({ ...current, [field]: value }));
    if (checked[field]) setFieldError(field, value);
    if (status !== 'sending') setStatus('idle');
  };

  const handleBlur = (field: Field) => () => {
    if (!values[field].trim()) return;
    setChecked((current) => ({ ...current, [field]: true }));
    setFieldError(field, values[field]);
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const found = validateContact(values);
    setErrors(found);
    setChecked({ name: true, email: true, subject: true, message: true });

    const firstInvalid = FIELDS.find(({ name }) => found[name]);
    if (firstInvalid) {
      setStatus('idle');
      form.current?.querySelector<HTMLElement>(`[name="${firstInvalid.name}"]`)?.focus();
      return;
    }

    setStatus('sending');
    try {
      const result = await deliverContact(values);
      setStatus(result);
      if (result === 'sent') {
        setValues(EMPTY_CONTACT);
        setChecked({});
      }
    } catch {
      setStatus('failed');
    }
  };

  return (
    <form
      ref={form}
      noValidate
      onSubmit={handleSubmit}
      className="grid gap-3.5 rounded-[14px] border border-line bg-card p-[18px] sm:grid-cols-2 sm:p-6"
    >
      {FIELDS.map(({ name, label, placeholder, type, autoComplete, wide }) => (
        <FormField
          key={name}
          name={name}
          label={label}
          placeholder={placeholder}
          type={type}
          autoComplete={autoComplete}
          value={values[name]}
          error={errors[name]}
          valid={Boolean(checked[name]) && !errors[name]}
          onChange={handleChange(name)}
          onBlur={handleBlur(name)}
          className={wide ? 'sm:col-span-2' : ''}
        />
      ))}

      <div aria-live="polite" className="empty:hidden sm:col-span-2">
        {status === 'sent' && (
          <FormBanner tone="success" title="Message sent">
            Thanks. I will reply by email.
          </FormBanner>
        )}
        {status === 'email-app' && (
          <FormBanner tone="success" title="Your message is ready to send">
            Press send in your email app to finish. If it did not open, write to{' '}
            <a className="break-words text-accent-ink underline" href={buildMailto(values)}>
              {profile.email}
            </a>
            . Your text is still here.
          </FormBanner>
        )}
        {status === 'failed' && (
          <FormBanner tone="error" title="Message not sent">
            Check your connection and try again, or{' '}
            <a className="text-accent-ink underline" href={buildMailto(values)}>
              send it by email
            </a>
            . Your text is still here.
          </FormBanner>
        )}
      </div>

      <Button
        type="submit"
        icon={status === 'sending' ? undefined : 'arrow'}
        leadIcon={status === 'sending' ? 'loop' : undefined}
        disabled={status === 'sending'}
        size="compact"
        className="w-full sm:col-span-2 sm:w-auto sm:justify-self-start"
      >
        {status === 'sending' ? 'Sending…' : 'Send Message'}
      </Button>
    </form>
  );
};
