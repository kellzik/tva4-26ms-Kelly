const form = document.querySelector('#feedback');
const status = document.querySelector('#status');
const messages = document.querySelector('#messages');
const endpoint = location.pathname.startsWith('/app/') ? '/app/api/notes' : '/api/notes';
async function loadMessages() {
  const response = await fetch(endpoint);
  if (!response.ok) throw new Error('API error');
  const data = await response.json();
  const notes = Array.isArray(data) ? data : data.notes;
  messages.replaceChildren();
  for (const note of (notes || []).slice(-5).reverse()) {
    const li = document.createElement('li');
    li.textContent = note.text;
    messages.append(li);
  }
}
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const text = form.elements.text.value.trim();
  if (!text) { status.textContent = 'Palun sisesta sõnum.'; return; }
  try {
    const response = await fetch(endpoint, {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({text})});
    if (!response.ok) throw new Error('API error');
    form.reset();
    status.textContent = 'Aitäh! Sõnum on saadetud.';
    await loadMessages();
  } catch { status.textContent = 'API ei vasta veel või sõnumite laadimine ebaõnnestus.'; }
});
loadMessages().catch(() => { status.textContent = 'API ei vasta veel.'; });
