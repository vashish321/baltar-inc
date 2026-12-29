// Sends the contact form through Web3Forms once a key is set; until then the form opens the visitor's email app.
// The key is WEB3FORMS_KEY in Vercel, passed on by next.config.mjs. It is meant to be public: it can only send to its owner's inbox.
const KEY = (process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? '').trim();
export const WEB3FORMS_ON = KEY !== '';

// Resolves to true only when Web3Forms says it accepted the message.
export const sendForm = async (subject, fields) => {
  try {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ access_key: KEY, subject, from_name: 'baltar.ca', ...fields }),
      signal: AbortSignal.timeout(15000),
    });
    return res.ok && (await res.json()).success === true;
  } catch {
    return false;
  }
};
