// The site has no server to receive forms, so forms open the visitor's own email app with the message filled in.
export const CONTACT_EMAIL = 'admin@baltar.ca';

export const openEmail = (subject, fields) => {
  const body = Object.entries(fields)
    .filter(([, value]) => value)
    .map(([label, value]) => `${label}: ${value}`)
    .join('\r\n');
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
};
