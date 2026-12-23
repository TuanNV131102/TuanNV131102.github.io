const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const link = (u, t) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>`;

// static content
$('profiles').innerHTML = link(PROFILE.scholar, 'Google Scholar') + link(PROFILE.linkedin, 'LinkedIn') + link(PROFILE.lab, 'POM Lab website') + link(PROFILE.hust, 'HUST profile') + `<a href="mailto:${PROFILE.email}">Email</a>`;
$('time').innerHTML = TIMELINE.map(([w, t, d, u]) => `<li><span class="meta">${w}</span><div><b>${t}</b>${d.replace('Precision Optics Metrology Lab', link(PROFILE.lab, 'Precision Optics Metrology Lab'))}${u ? '. ' + link(PROFILE[u], 'Staff profile') : ''}</div></li>`).join('');
$('skills').innerHTML = SKILLS.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('');
$('contact').innerHTML = `<p><b>Email</b><br><a href="mailto:${PROFILE.email}">${PROFILE.email}</a></p><p><b>Lab</b><br>${link(PROFILE.lab, 'Precision Optics Metrology Lab')}<br>Room 119, Frontier Building (32)<br>232 Gongneung-ro, Nowon-gu<br>Seoul 01811, Korea</p>`;

// projects: index, then one clearly separated block per project
$('index').innerHTML = PROJECTS.map((p, i) => `<a href="#${p.id}" style="--c:${p.color}"><img src="images/${p.thumb}.webp" width="1920" height="1080" alt=""><span><b>${i + 1}</b>${p.name}</span></a>`).join('');
$('research').innerHTML = PROJECTS.map((p, i) => `<section class="project" id="${p.id}" style="--c:${p.color}" aria-labelledby="t-${p.id}">
  <header class="wrap phead"><p class="num">Project ${i + 1}</p><h2 id="t-${p.id}">${p.title}</h2>
    <div class="intro"><p class="lead">${p.text}</p><dl>${p.facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v.replace('POM Lab', link(PROFILE.lab, 'POM Lab'))}</dd></div>`).join('')}</dl></div></header>
  ${p.parts.map((t, n) => `<div class="part">
    ${p.parts.length > 1 ? `<div class="wrap"><p class="pl">Part ${n + 1} of ${p.parts.length}: ${t.label}</p></div>` : ''}
    <div class="wrap ptxt"><h3>${t.title}</h3><div>${t.text.map(x => `<p>${x}</p>`).join('')}${t.links ? `<p class="meta">Papers: ${t.links.map(([d, l]) => link('https://doi.org/' + d, l)).join(', ')}</p>` : ''}</div></div>
    <figure class="wrap scene"><div><img src="images/${t.id}.webp" width="1920" height="1080" alt="${t.alt}" loading="lazy">${(t.labels || []).map(([x, l, y]) => `<span class="tag" style="left:${l}%;top:${y}%">${x}</span>`).join('')}</div><figcaption><span class="l">a</span>${t.cap}</figcaption></figure>
    <div class="wrap panels">${t.panels.map((c, k) => `<figure><img src="images/panels/${t.id}-${'bcd'[k]}.webp" width="968" height="682" alt="" loading="lazy"><figcaption><span class="l">${'bcd'[k]}</span>${c}</figcaption></figure>`).join('')}</div></div>`).join('')}
</section>`).join('');

// publications: saved list first, then a live Crossref check
const words = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').match(/[a-z]+/g)?.sort().join(' ') || '';
const isMe = n => ['nguyen tuan van', 'nguyen tuan'].includes(words(n));
const key = t => t.toLowerCase().replace(/[^a-z0-9]/g, '');
const drawPubs = list => $('pubs').innerHTML = list.sort((a, b) => b.year - a.year).map(p => `<li><span class="yr">${esc(p.year)}</span><div>${link('https://doi.org/' + p.doi, p.title)}${p.fresh ? ' <span class="new">New</span>' : ''}<p>${p.authors.map(a => isMe(a) ? `<b>${esc(a)}</b>` : esc(a)).join(', ')}</p><p class="meta">${esc(p.venue)}</p></div></li>`).join('');
drawPubs([...PUBS]);
(async () => {
  const mates = COAUTHORS.map(words), found = [], seen = new Set(PUBS.map(p => key(p.title)));
  // Crossref refuses parallel requests (429), so ask one at a time and retry
  const ok = [];
  for (const q of QUERIES) for (let n = 0; n < 3; n++) {
    try {
      const r = await fetch('https://api.crossref.org/works?rows=60&select=DOI,title,author,container-title,issued&' + q, { signal: AbortSignal.timeout(20000) });
      if (!r.ok) throw r.status;
      ok.push((await r.json()).message.items);
      await new Promise(f => setTimeout(f, 1200)); // limit is one request per second
      break;
    } catch (e) { await new Promise(f => setTimeout(f, 1500 * (n + 1))); }
  }
  ok.flat().forEach(m => {
    const names = (m.author || []).map(a => [a.given, a.family || a.name].filter(Boolean).join(' ').trim()), title = m.title?.[0];
    if (!title || seen.has(key(title)) || !names.some(isMe) || !names.some(n => mates.includes(words(n)))) return;
    seen.add(key(title));
    found.push({ year: m.issued?.['date-parts']?.[0]?.[0] || '', title, authors: names, venue: (m['container-title'] || []).slice(-1)[0] || '', doi: m.DOI, fresh: true });
  });
  if (found.length) drawPubs([...PUBS, ...found]);
  const now = new Date().toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' });
  $('live').textContent = ok.length === QUERIES.length ? `Checked live with Crossref on ${now}. ${found.length ? found.length + ' new.' : 'The list is up to date.'}` : 'The live check did not finish. This is the saved list.';
})();
