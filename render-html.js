import { readFileSync } from 'node:fs';

const index = new URL('./index.html', import.meta.url);
const data = new URL('./cv.json', import.meta.url);

const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

function escapeHTML(text) {
  return text.replace(/[&<>"']/g, character => entities[character]);
}

function renderLink({ label, url }) {
  return `<a href="${escapeHTML(url)}">${escapeHTML(label)}</a>`;
}

function renderRole({ title, company, period, location, highlights, skills }) {
  const details = highlights?.map(parts => {
    const text = parts.map(part => typeof part === 'string'
      ? escapeHTML(part)
      : `<strong>${escapeHTML(part.strong)}</strong>`).join('');
    return `<li>${text}</li>`;
  }).join('\n');

  return `<article class="role">
    <header class="role-header">
      <div class="role-title">
        <h3>${escapeHTML(title)}</h3>
        ${company ? `<p class="company">${escapeHTML(company)}</p>` : ''}
      </div>
      <p class="meta">${escapeHTML(period)} · ${escapeHTML(location)}</p>
    </header>
    ${details ? `<ul>\n${details}\n</ul>` : ''}
    ${skills?.length ? `<p class="tags">${escapeHTML(skills.join(' · '))}</p>` : ''}
  </article>`;
}

export function renderHTML({ template = readFileSync(index, 'utf8'), base = './' } = {}) {
  const cv = JSON.parse(readFileSync(data, 'utf8'));
  const metadata = `<title>${escapeHTML(cv.name)} — ${escapeHTML(cv.headline)}</title>
  <meta name="description" content="${escapeHTML(cv.description)}">`;
  const content = `<main class="page">
    <header class="masthead">
      <img class="photo" src="${escapeHTML(cv.photo)}" alt="Portrait of ${escapeHTML(cv.name)}" width="180" height="180">
      <div>
        <h1>${escapeHTML(cv.name)}</h1>
        <p class="headline">${escapeHTML(cv.headline)}</p>
        <ul class="contact">
          <li>${renderLink({ url: `mailto:${cv.email}`, label: cv.email })}</li>
          <li>${renderLink({ url: `tel:${cv.phone.number}`, label: cv.phone.display })}</li>
          <li>${escapeHTML(cv.location)}</li>
        </ul>
        <ul class="contact">${cv.links.map(link => `<li>${renderLink(link)}</li>`).join('')}</ul>
      </div>
    </header>
    <section>
      <h2>Summary</h2>
      <p>${escapeHTML(cv.summary)}</p>
    </section>
    <section>
      <h2>Experience</h2>
      ${cv.experience.map(renderRole).join('\n')}
    </section>
    <section>
      <h2>Skills &amp; Background</h2>
      <dl class="skills">
        ${cv.background.map(({ label, value }) => `<dt>${escapeHTML(label)}</dt><dd>${escapeHTML(value)}</dd>`).join('\n')}
      </dl>
    </section>
  </main>`;

  return template
    .replace('<base href="./">', () => `<base href="${escapeHTML(base)}">`)
    .replace('<!-- CV metadata -->', () => metadata)
    .replace('<!-- CV content -->', () => content);
}
