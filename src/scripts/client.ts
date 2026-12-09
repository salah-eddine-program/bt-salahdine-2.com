const form = document.querySelector<HTMLFormElement>('#contact-form');
form?.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const email = 'benettouati.salah.eddin@gmail.com';
  const body = `Name: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`;
  const subject = encodeURIComponent(String(data.get('subject') ?? ''));
  window.location.href = `mailto:${email}?subject=${subject}&body=${encodeURIComponent(body)}`;
});
const search = document.querySelector<HTMLInputElement>('#site-search');
const filter = document.querySelector<HTMLSelectElement>('#site-filter');
const cards = [...document.querySelectorAll<HTMLElement>('#search-results [data-search]')];
const empty = document.querySelector<HTMLElement>('#no-results');
const count = document.querySelector<HTMLElement>('#search-count');
function updateSearch() {
  if (!search || !filter || !empty || !count) return;
  let visible = 0;
  const query = search.value.trim().toLocaleLowerCase();
  for (const card of cards) {
    const text = `${card.dataset.search ?? ''}`.toLocaleLowerCase();
    const show = text.includes(query) && (filter.value === 'all' || filter.value === card.dataset.category);
    card.hidden = !show;
    if (show) visible += 1;
  }
  empty.hidden = visible > 0;
  const language = document.documentElement.lang;
  const label = language === 'ar' ? 'نتيجة' : language === 'fr' ? 'résultats' : 'results';
  count.textContent = `${visible} ${label}`;
}
search?.addEventListener('input', updateSearch);
filter?.addEventListener('change', updateSearch);
