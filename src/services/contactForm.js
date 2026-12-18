export function validateContactForm(payload) {
  const errors = {};

  if (!payload.name.trim()) {
    errors.name = 'Please enter your name.';
  }

  const email = payload.email_from.trim();
  if (!email) {
    errors.email_from = 'Please enter your email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email_from = 'Please enter a valid email address.';
  }

  const phone = payload.phone.trim();
  if (phone && !/^[+\d\s().-]{6,20}$/.test(phone)) {
    errors.phone = 'Please enter a valid phone number.';
  }

  if (!payload.subject.trim()) {
    errors.subject = 'Please enter a subject.';
  }

  if (!payload.description.trim()) {
    errors.description = 'Please enter your message.';
  }

  return errors;
}

export async function submitContactToGoogleSheets(payload) {
  const webAppUrl = (import.meta.env.VITE_GOOGLE_APPS_SCRIPT_URL ?? '').trim();

  if (!webAppUrl) {
    return {
      ok: false,
      notConfigured: true,
      message:
        'Google Apps Script Web App URL is not configured. Set VITE_GOOGLE_APPS_SCRIPT_URL in your environment to enable Google Sheets submissions.',
    };
  }

  try {
    const response = await fetch(webAppUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify({
        name: payload.name.trim(),
        phone: payload.phone.trim(),
        email_from: payload.email_from.trim(),
        subject: payload.subject.trim(),
        description: payload.description.trim(),
        email_to: payload.email_to,
        submittedAt: new Date().toISOString(),
      }),
    });

    if (!response.ok) {
      return {
        ok: false,
        message: 'Unable to send your message right now. Please try again later.',
      };
    }

    return { ok: true };
  } catch {
    return {
      ok: false,
      message:
        'Network error while contacting the Google Sheets Web App. Please verify your connection and try again.',
    };
  }
}
