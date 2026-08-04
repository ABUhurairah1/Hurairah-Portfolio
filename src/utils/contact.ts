export interface ContactPayload {
  name: string;
  email: string;
  interest: string;
  budget: string;
  message: string;
}

export type SubmitResult = { ok: true } | { ok: false; error: string };

/**
 * Pluggable submit target. Point `VITE_CONTACT_ENDPOINT` at Formspree, Resend,
 * a Netlify function, or your own API — anything that accepts a JSON POST.
 *
 * With no endpoint configured the form still validates and gives feedback, but
 * reports honestly that delivery is not wired up rather than showing a success
 * message for a request that never happened.
 */
export async function submitContactForm(payload: ContactPayload): Promise<SubmitResult> {
  const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT;

  if (!endpoint) {
    return {
      ok: false,
      error: 'Message delivery is not configured yet. Please email me directly for now.',
    };
  }

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      return {
        ok: false,
        error: 'Something went wrong sending your message. Please try again.',
      };
    }
    return { ok: true };
  } catch {
    return {
      ok: false,
      error: 'Could not reach the server. Check your connection and try again.',
    };
  }
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export type ContactErrors = Partial<Record<keyof ContactPayload, string>>;

export function validateContact(values: ContactPayload): ContactErrors {
  const errors: ContactErrors = {};

  if (!values.name.trim()) errors.name = 'Please enter your name.';
  if (!values.email.trim()) errors.email = 'Please enter your email address.';
  else if (!EMAIL_PATTERN.test(values.email))
    errors.email = 'That does not look like a valid email address.';
  if (!values.interest) errors.interest = 'Please choose what you are interested in.';
  if (!values.budget) errors.budget = 'Please choose a budget range.';
  if (!values.message.trim()) errors.message = 'Please tell me a little about the project.';

  return errors;
}
