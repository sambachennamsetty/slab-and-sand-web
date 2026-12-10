/**
 * Enquiry form. Sends to Web3Forms when PUBLIC_WEB3FORMS_KEY is set.
 * v2: switch the endpoint to the Spring Boot API (POST /api/enquiries); nothing else changes.
 */
const ENDPOINT = 'https://api.web3forms.com/submit';

export function initEnquiry(accessKey: string | undefined) {
  const form = document.querySelector<HTMLFormElement>('[data-enquiry]');
  if (!form) return;
  const status = form.querySelector<HTMLElement>('[data-status]')!;
  const button = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
  const say = (msg: string, ok: boolean) => {
    status.textContent = msg;
    status.dataset.ok = String(ok);
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    if (data.get('botcheck')) return; // honeypot
    if (!accessKey) {
      say(form.dataset.error!, false);
      console.warn('Enquiry form is not connected: set PUBLIC_WEB3FORMS_KEY.');
      return;
    }
    data.set('access_key', accessKey);
    data.set('subject', `New enquiry from ${data.get('name')} (${data.get('location')})`);
    button.disabled = true;
    say('Sending…', true);
    try {
      const res = await fetch(ENDPOINT, { method: 'POST', body: data });
      const json = await res.json();
      if (!json.success) throw new Error(json.message);
      form.reset();
      say(form.dataset.success!, true);
    } catch {
      say(form.dataset.error!, false);
    } finally {
      button.disabled = false;
    }
  });
}
