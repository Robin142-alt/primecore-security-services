export interface ContactFormValues {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+\d\s().-]{7,30}$/;

export function sanitizeContactInput(
  raw: Partial<Record<keyof ContactFormValues, unknown>>
): ContactFormValues {
  return {
    fullName: typeof raw.fullName === "string" ? raw.fullName.trim() : "",
    email: typeof raw.email === "string" ? raw.email.trim() : "",
    phone: typeof raw.phone === "string" ? raw.phone.trim() : "",
    subject: typeof raw.subject === "string" ? raw.subject.trim() : "",
    message: typeof raw.message === "string" ? raw.message.trim() : "",
  };
}

export function validateContactForm(values: ContactFormValues): {
  valid: boolean;
  errors: ContactFormErrors;
} {
  const errors: ContactFormErrors = {};

  if (!values.fullName) {
    errors.fullName = "Please enter your full name.";
  } else if (values.fullName.length < 2) {
    errors.fullName = "Full name must be at least 2 characters.";
  } else if (values.fullName.length > 120) {
    errors.fullName = "Full name must not exceed 120 characters.";
  }

  if (!values.email) {
    errors.email = "Please enter your email address.";
  } else if (!EMAIL_REGEX.test(values.email) || values.email.length > 160) {
    errors.email = "Please enter a valid email address.";
  }

  if (!values.phone) {
    errors.phone = "Please enter your phone number.";
  } else if (!PHONE_REGEX.test(values.phone)) {
    errors.phone = "Please enter a valid phone number (at least 7 digits).";
  }

  if (!values.subject) {
    errors.subject = "Please enter a subject for your enquiry.";
  } else if (values.subject.length < 3) {
    errors.subject = "Subject must be at least 3 characters.";
  } else if (values.subject.length > 150) {
    errors.subject = "Subject must not exceed 150 characters.";
  }

  if (!values.message) {
    errors.message = "Please enter your message.";
  } else if (values.message.length < 10) {
    errors.message = "Message must be at least 10 characters.";
  } else if (values.message.length > 3000) {
    errors.message = "Message must not exceed 3,000 characters.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
