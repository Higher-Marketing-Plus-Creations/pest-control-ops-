// Set this to your n8n (or other) webhook URL to receive submissions
const FORM_ENDPOINT = '';
document.addEventListener('DOMContentLoaded', () => {
  const f = document.getElementById('briefing');
  if (!f) return;
  f.addEventListener('submit', async e => {
    e.preventDefault();
    const d = new FormData(f);
    const data = {
      name: d.get('name'), company: d.get('company'), phone: d.get('phone'),
      email: d.get('email'), city: d.get('city'), notes: d.get('notes'),
      interests: d.getAll('interests'), page: location.pathname,
      submittedAt: new Date().toISOString()
    };
    try {
      if (FORM_ENDPOINT) {
        await fetch(FORM_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
      } else {
        console.log('Form data', data);
      }
    } catch (err) { console.error(err); }
    f.style.display = 'none';
    document.getElementById('thanks').style.display = 'block';
  });
});
