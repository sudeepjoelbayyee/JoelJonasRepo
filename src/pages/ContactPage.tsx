import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Linkedin,
  Instagram,
  Youtube,
  Mail,
} from 'lucide-react';
import { Seo } from '@/components/Seo';
import { Reveal } from '@/components/ui/Reveal';
import { Eyebrow } from '@/components/ui/Eyebrow';

interface FormData {
  name: string;
  company: string;
  email: string;
  role: string;
  engagementType: string;
  lookingFor: string;
  message: string;
}

const initialForm: FormData = {
  name: '',
  company: '',
  email: '',
  role: '',
  engagementType: '',
  lookingFor: '',
  message: '',
};

const engagementTypes = [
  'Project',
  'Retainer',
  'Long-Term Contract',
  'Embedded Partnership',
  'Other',
];

const GOOGLE_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbxfLjhoYwPHmBumJqXMCxZtT4g07B-JYz2KgvuejaICbxBKZese9BNMfy3s4LvQxG3D/exec';

export function ContactPage() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setIsSubmitting(true);
    setSubmitError('');

    try {
      /*
       * URLSearchParams is intentionally used here instead of JSON.
       * This allows the Google Apps Script endpoint to receive the
       * form values through e.parameter without requiring CORS
       * configuration on the Google side.
       */

      const formData = new URLSearchParams();

      formData.append('name', form.name);
      formData.append('company', form.company);
      formData.append('email', form.email);
      formData.append('role', form.role);
      formData.append(
        'engagementType',
        form.engagementType
      );
      formData.append(
        'lookingFor',
        form.lookingFor
      );
      formData.append('message', form.message);

      formData.append(
        'submittedAt',
        new Date().toLocaleString('en-IN', {
          dateStyle: 'medium',
          timeStyle: 'short',
        })
      );

      /*
       * no-cors is used because Google Apps Script Web Apps
       * do not provide normal browser CORS handling for this
       * type of frontend request.
       */

      await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        body: formData,
      });

      /*
       * With no-cors, the browser cannot read the response from
       * Google Apps Script. If the request itself completes,
       * we show the successful submission state.
       */

      setSubmitted(true);
      setForm(initialForm);
    } catch (error) {
      console.error(
        'Unable to submit contact form:',
        error
      );

      setSubmitError(
        'Something went wrong while submitting the form. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Seo
        title="Contact | Joel & Jonas"
        description="Start a conversation with Joel & Jonas. Tell us what you're building, where you need support and what you want to achieve."
      />

      {/* Hero */}
      <section className="pt-40 lg:pt-52 pb-16 lg:pb-24 bg-cream-50">
        <div className="max-w-8xl mx-auto px-6 lg:px-12">
          <Reveal>
            <Eyebrow>Contact</Eyebrow>
          </Reveal>

          <Reveal delay={1}>
            <h1 className="mt-8 text-display-xl font-display text-ink-900 text-balance max-w-5xl">
              Let's start a{' '}
              <span className="italic text-ink-500">
                conversation.
              </span>
            </h1>
          </Reveal>

          <Reveal delay={2}>
            <p className="mt-8 text-lg lg:text-xl text-ink-500 leading-relaxed max-w-3xl">
              Tell us what you're building, where you need support and what you want to achieve.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-16 lg:py-24 bg-cream-50 border-t border-ink-100">
        <div className="max-w-8xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">

            {/* Form */}
            <div className="lg:col-span-7">
              <Reveal>
                {submitted ? (
                  <div className="p-10 lg:p-16 bg-cream-100 border border-ink-100 text-center">

                    <div className="w-14 h-14 mx-auto flex items-center justify-center bg-ink-900 text-cream-50">
                      <Check className="w-7 h-7" />
                    </div>

                    <h2 className="mt-8 font-display text-3xl text-ink-900">
                      Thank you for reaching out.
                    </h2>

                    <p className="mt-4 text-ink-500 max-w-md mx-auto">
                      Your details have been submitted successfully.
                    </p>

                    <button
                      onClick={() => {
                        setForm(initialForm);
                        setSubmitted(false);
                        setSubmitError('');
                      }}
                      className="mt-8 text-sm font-medium text-ink-900 border-b border-ink-300 hover:border-ink-900 transition-colors duration-300 pb-1"
                    >
                      Send another message
                    </button>

                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >

                    {/* Name + Company */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <Field
                        label="Name"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                      />

                      <Field
                        label="Company"
                        name="company"
                        value={form.company}
                        onChange={handleChange}
                      />
                    </div>

                    {/* Email + Role */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <Field
                        label="Work Email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                      />

                      <Field
                        label="Role"
                        name="role"
                        value={form.role}
                        onChange={handleChange}
                      />
                    </div>

                    {/* Engagement Type */}
                    <SelectField
                      label="Engagement Type"
                      name="engagementType"
                      value={form.engagementType}
                      onChange={handleChange}
                      options={engagementTypes}
                      placeholder="Select an engagement type"
                    />

                    {/* Looking For */}
                    <Field
                      label="What are you looking for?"
                      name="lookingFor"
                      value={form.lookingFor}
                      onChange={handleChange}
                    />

                    {/* Message */}
                    <TextAreaField
                      label="Message"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      required
                    />

                    {/* Error Message */}
                    {submitError && (
                      <div className="p-4 border border-red-200 bg-red-50 text-sm text-red-700">
                        {submitError}
                      </div>
                    )}

                    {/* Submit */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="group inline-flex items-center gap-2 px-8 py-4 bg-ink-900 text-cream-50 text-sm font-medium tracking-wide hover:bg-ink-800 transition-colors duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? 'Submitting...' : 'Submit'}

                      {!isSubmitting && (
                        <ArrowUpRight
                          className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      )}
                    </button>

                  </form>
                )}
              </Reveal>
            </div>

            {/* Contact Information */}
            <div className="lg:col-span-4 lg:col-start-9">
              <Reveal delay={1}>
                <div className="lg:sticky lg:top-28 space-y-10">

                  {/* Email */}
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-400 mb-4">
                      Email
                    </p>

                    <a
                      href="mailto:collabs.joelsgospel@gmail.com"
                      className="inline-flex items-center gap-2 text-lg text-ink-900 hover:text-ink-700 transition-colors duration-300"
                    >
                      <Mail className="w-4 h-4 text-ink-400" />

                      collabs.joelsgospel@gmail.com
                    </a>
                  </div>

                  {/* Social */}
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-400 mb-4">
                      Social
                    </p>

                    <ul className="space-y-3">
                      {[
                        {
                          label: 'LinkedIn',
                          href: '#',
                          icon: Linkedin,
                        },
                        {
                          label: 'Instagram',
                          href: '#',
                          icon: Instagram,
                        },
                        {
                          label: 'YouTube',
                          href: '#',
                          icon: Youtube,
                        },
                      ].map((s) => (
                        <li key={s.label}>
                          <a
                            href={s.href}
                            className="inline-flex items-center gap-3 text-ink-700 hover:text-ink-900 transition-colors duration-300"
                          >
                            <s.icon className="w-4 h-4 text-ink-400" />
                            {s.label}
                          </a>
                        </li>
                      ))}
                    </ul>

                    <p className="mt-3 text-xs text-ink-400">
                      Placeholder — add your real profile links.
                    </p>
                  </div>

                  {/* Phone */}
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-400 mb-4">
                      Phone
                    </p>

                    <p className="text-ink-500 text-sm">
                      Optional phone number placeholder
                    </p>
                  </div>

                  {/* Availability */}
                  <div className="pt-8 border-t border-ink-100">
                    <p className="text-sm text-ink-500 leading-relaxed">
                      Available for long-term partnerships, retainers, and embedded engagements
                      worldwide.
                    </p>
                  </div>

                </div>
              </Reveal>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}

/* -------------------------------------------------------------------------- */
/* Field                                                                       */
/* -------------------------------------------------------------------------- */

interface FieldProps {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: string;
  required?: boolean;
}

function Field({
  label,
  name,
  value,
  onChange,
  type = 'text',
  required,
}: FieldProps) {
  return (
    <div>
      <label
        htmlFor={name}
        className="block text-xs font-mono uppercase tracking-[0.15em] text-ink-400 mb-3"
      >
        {label}{' '}
        {required && (
          <span className="text-ink-600">*</span>
        )}
      </label>

      <input
        type={type}
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full px-0 py-3 bg-transparent border-0 border-b border-ink-200 text-ink-900 text-base focus:outline-none focus:border-ink-900 transition-colors duration-300 placeholder:text-ink-300"
      />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Select Field                                                                */
/* -------------------------------------------------------------------------- */

interface SelectFieldProps {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  options: string[];
  placeholder: string;
}

function SelectField({
  label,
  name,
  value,
  onChange,
  options,
  placeholder,
}: SelectFieldProps) {
  return (
    <div>
      <label
        htmlFor={name}
        className="block text-xs font-mono uppercase tracking-[0.15em] text-ink-400 mb-3"
      >
        {label}
      </label>

      <select
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        className="w-full px-0 py-3 bg-transparent border-0 border-b border-ink-200 text-ink-900 text-base focus:outline-none focus:border-ink-900 transition-colors duration-300 appearance-none cursor-pointer"
      >
        <option value="" disabled>
          {placeholder}
        </option>

        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Text Area Field                                                             */
/* -------------------------------------------------------------------------- */

interface TextAreaFieldProps {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  required?: boolean;
}

function TextAreaField({
  label,
  name,
  value,
  onChange,
  required,
}: TextAreaFieldProps) {
  return (
    <div>
      <label
        htmlFor={name}
        className="block text-xs font-mono uppercase tracking-[0.15em] text-ink-400 mb-3"
      >
        {label}{' '}
        {required && (
          <span className="text-ink-600">*</span>
        )}
      </label>

      <textarea
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        rows={5}
        className="w-full px-0 py-3 bg-transparent border-0 border-b border-ink-200 text-ink-900 text-base focus:outline-none focus:border-ink-900 transition-colors duration-300 placeholder:text-ink-300 resize-none"
      />
    </div>
  );
}