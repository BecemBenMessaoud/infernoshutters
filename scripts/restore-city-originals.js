window.restoreCityOriginals = async function restoreCityOriginals(city) {
  const csrf = decodeURIComponent((document.cookie.match(/(?:^|; )hubspotapi-csrf=([^;]+)/) || [])[1] || '');
  const headers = {
    Accept: 'application/json',
    'Content-Type': 'application/json',
    'X-HubSpot-CSRF-hubspotapi': csrf,
  };

  async function getJson(url) {
    const r = await fetch(url, { credentials: 'include', headers: { Accept: 'application/json', 'X-HubSpot-CSRF-hubspotapi': csrf } });
    if (!r.ok) throw new Error(`GET ${url} failed: ${r.status}`);
    return r.json();
  }

  function walk(node, acc) {
    if (!node || typeof node !== 'object') return;
    if (node.params) acc.push(node);
    if (node.rows) {
      const rows = Array.isArray(node.rows) ? node.rows : Object.values(node.rows);
      rows.forEach((row) => {
        if (row && typeof row === 'object') {
          if (row.type || row.params) walk(row, acc);
          else Object.values(row).forEach((child) => walk(child, acc));
        }
      });
    }
    if (node['0']) walk(node['0'], acc);
  }

  function findModules(node, acc) {
    if (!node || typeof node !== 'object') return;
    if (node.type === 'custom_widget') acc.push(node);
    if (node.rows) {
      const rows = Array.isArray(node.rows) ? node.rows : Object.values(node.rows);
      rows.forEach((row) => {
        if (row && typeof row === 'object') {
          if (row.type) findModules(row, acc);
          else Object.values(row).forEach((child) => findModules(child, acc));
        }
      });
    }
    if (node['0']) findModules(node['0'], acc);
  }

  function decode(html) {
    const d = document.createElement('div');
    d.innerHTML = html || '';
    return d;
  }

  function textOf(html) {
    return decode(html).textContent.replace(/\s+/g, ' ').trim();
  }

  function fixAddress(s) {
    return String(s || '').replaceAll('228 Macdonald Ave', '230 Macdonald Ave');
  }

  function esc(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function pinSvg() {
    return '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#F97316" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"></path><circle cx="12" cy="9.5" r="2.5"></circle></svg>';
  }

  function imgSrc(value) {
    if (!value) return '';
    if (typeof value === 'string') return value;
    return value.src || value.url || '';
  }

  function collectImages(blob) {
    const images = [];
    const re = /https?:[^"'\\\s]+?\.(?:jpg|jpeg|png|webp|gif)/gi;
    let m;
    while ((m = re.exec(blob))) {
      const url = m[0].replace(/\\u002F/g, '/');
      if (!/Capture|favicon|logo/i.test(url) && !images.includes(url)) images.push(url);
    }
    return images;
  }

  function addFaq(faqs, q, a) {
    const question = fixAddress(textOf(q) || String(q || '').trim());
    const answer = fixAddress(textOf(a) || String(a || '').trim());
    if (!question || !answer) return;
    if (faqs.some((item) => item.q === question)) return;
    faqs.push({ q: question, a: answer });
  }

  function optionBucket(title) {
    const t = String(title || '').toLowerCase();
    if (/wildfire|fire/.test(t)) return 'wildfire';
    if (/security|storefront/.test(t)) return 'security';
    if (/storm|snow|wind|sun/.test(t)) return 'storm';
    return '';
  }

  const sf = await getJson('https://app-na2.hubspot.com/content/api/v4/landing-pages/445707187931?portalId=247352385');
  const original = await getJson(`https://app-na2.hubspot.com/content/api/v2/pages/${city.id}/versions/${city.versionId}?portalId=247352385`);
  const originalLayout = original.layout_sections || original.layoutSections;
  const origMods = [];
  walk(originalLayout.main_content, origMods);

  const images = collectImages(JSON.stringify(originalLayout));
  if (!images.length) throw new Error('No original images found for ' + city.slug);

  const heroMod = origMods.find((m) => (m.params.path || '').includes('inferno_beach_protection_hero'));
  const photosMod = origMods.find((m) => (m.params.path || '').includes('preparation_and_photos'));
  const faqMod = origMods.find((m) => (m.params.path || '').includes('inferno_beach_protection_faq'));
  const formIntro = origMods.find((m) => (m.params.path || '').includes('form_intro'));

  const contentMods = origMods.filter((m) => {
    const path = m.params.path || '';
    const html = m.params.html || m.params.section_html || '';
    if (!html) return false;
    if (path.includes('footer') || path.includes('form')) return false;
    if (/INFERNO\s*-\s*ROLL Wildfire-Resistant Rolling Shutters/i.test(html)) return false;
    if (/id="quote-form"/.test(html) && html.length < 120) return false;
    return true;
  });
  const contentHtml = contentMods.map((m) => fixAddress(m.params.html || m.params.section_html || '')).join('\n');
  const root = decode(contentHtml);

  const faqs = [];
  if (faqMod) {
    for (let i = 1; i <= 8; i += 1) addFaq(faqs, faqMod.params['q' + i], faqMod.params['a' + i]);
  }
  [...root.querySelectorAll('h3')].forEach((h3) => {
    const q = h3.textContent.replace(/\s+/g, ' ').trim();
    if (!/\?$/.test(q) && !/how much|how do i|what should i|what finishes|what warranty|who installs|which roll|do you|can |are |will |do i |do the /i.test(q)) return;
    let a = '';
    let sib = h3.nextElementSibling;
    while (sib && sib.tagName !== 'H3' && sib.tagName !== 'H2') {
      a += ' ' + sib.textContent.replace(/\s+/g, ' ').trim();
      sib = sib.nextElementSibling;
    }
    addFaq(faqs, q, a);
  });

  const h2s = [...root.querySelectorAll('h2')].map((h) => h.textContent.replace(/\s+/g, ' ').trim()).filter(Boolean);
  const paragraphs = [...root.querySelectorAll('p')].map((p) => p.textContent.replace(/\s+/g, ' ').trim()).filter((t) => t.length > 40);

  const heroEyebrow = fixAddress((heroMod && heroMod.params.eyebrow) || city.fallbackEyebrow);
  const heroHeadline = fixAddress((heroMod && heroMod.params.headline) || city.fallbackHeadline);
  const heroBodyHtml = fixAddress((heroMod && heroMod.params.body_copy) || '');
  const heroBody = textOf(heroBodyHtml) || paragraphs[0] || '';

  const weatherH2 = h2s.find((h) => !/question|why |how it works|options/i.test(h)) || h2s[0] || heroHeadline;
  const weatherHeadingEl = [...root.querySelectorAll('h2')].find((h) => h.textContent.replace(/\s+/g, ' ').trim() === weatherH2);
  let weatherP = '';
  if (weatherHeadingEl) {
    let n = weatherHeadingEl.nextElementSibling;
    while (n && n.tagName !== 'H2' && n.tagName !== 'H3') {
      if (n.tagName === 'P') {
        weatherP = n.textContent.replace(/\s+/g, ' ').trim();
        if (weatherP) break;
      }
      n = n.nextElementSibling;
    }
  }
  if (!weatherP) weatherP = paragraphs.find((p) => p !== heroBody && !/areas we quote|neighborhoods we quote|communities we quote/i.test(p)) || paragraphs[0] || heroBody;

  const hoodHeadingEl = [...root.querySelectorAll('h2,h3')].find((el) => /neighborhoods we quote|areas we quote|communities we quote/i.test(el.textContent));
  const hoodsTitle = hoodHeadingEl
    ? hoodHeadingEl.textContent.replace(/\s+/g, ' ').trim()
    : `${city.city} areas we quote`;
  let hoods = [];
  if (hoodHeadingEl) {
    let n = hoodHeadingEl.nextElementSibling;
    while (n && n.tagName !== 'H2' && n.tagName !== 'H3') {
      if (n.tagName === 'UL' || n.tagName === 'OL') {
        hoods = [...n.querySelectorAll('li')].map((li) => li.textContent.replace(/\s+/g, ' ').trim()).filter(Boolean);
        break;
      }
      n = n.nextElementSibling;
    }
  }
  [...root.querySelectorAll('p,li')].forEach((el) => {
    const t = el.textContent.replace(/\s+/g, ' ').trim();
    if (/areas we quote:/i.test(t) && t.includes(':')) {
      t.split(':').slice(1).join(':').split(/,| and /).map((item) => item.replace(/\.$/, '').trim()).filter((item) => item.length > 2).forEach((item) => {
        if (!hoods.includes(item)) hoods.push(item);
      });
    }
  });
  if (!hoods.length) hoods = ['Homes and businesses in ' + city.city];

  const options = {
    stormTitle: 'Storm and wind protection',
    stormP: '',
    securityTitle: 'Security roll shutters (standard and heavy-duty)',
    securityP: '',
    wildfireTitle: 'Wildfire protection',
    wildfireP: '',
  };
  let optionsH2 = `Roll shutter options for ${city.city} properties`;
  let optionsP = '';
  let productA = '';
  let productB = '';
  if (photosMod) {
    optionsH2 = photosMod.params.heading || optionsH2;
    optionsP = textOf(photosMod.params.intro_copy);
    productA = imgSrc(photosMod.params.photo_one);
    productB = imgSrc(photosMod.params.photo_two);
    [
      [photosMod.params.step_one_title, photosMod.params.step_one_copy],
      [photosMod.params.step_two_title, photosMod.params.step_two_copy],
      [photosMod.params.step_three_title, photosMod.params.step_three_copy],
    ].forEach(([title, copy]) => {
      const bucket = optionBucket(title);
      if (!bucket) return;
      options[bucket + 'Title'] = title;
      options[bucket + 'P'] = textOf(copy);
    });
  }
  const optionsHeadingEl = [...root.querySelectorAll('h2')].find((h) => /option/i.test(h.textContent));
  if (optionsHeadingEl) {
    optionsH2 = optionsHeadingEl.textContent.replace(/\s+/g, ' ').trim();
    let n = optionsHeadingEl.nextElementSibling;
    while (n && n.tagName !== 'H2' && n.tagName !== 'H3') {
      if (!optionsP && n.tagName === 'P') optionsP = n.textContent.replace(/\s+/g, ' ').trim();
      n = n.nextElementSibling;
    }
    n = optionsHeadingEl.nextElementSibling;
    while (n && n.tagName !== 'H2') {
      const heads = n.tagName === 'H3' ? [n] : [...n.querySelectorAll('h3')];
      heads.forEach((h3) => {
        const title = h3.textContent.replace(/\s+/g, ' ').trim();
        const bucket = optionBucket(title);
        let copy = '';
        let sib = h3.nextElementSibling;
        while (sib && sib.tagName !== 'H3' && sib.tagName !== 'H2') {
          copy += ' ' + sib.textContent.replace(/\s+/g, ' ').trim();
          sib = sib.nextElementSibling;
        }
        if (!copy.trim() && h3.parentElement) {
          copy = h3.parentElement.textContent.replace(title, '').replace(/\s+/g, ' ').trim();
        }
        if (bucket && copy.trim()) {
          options[bucket + 'Title'] = title;
          options[bucket + 'P'] = copy.trim();
        }
      });
      n = n.nextElementSibling;
    }
  }
  if (!optionsP) optionsP = weatherP;
  if (!options.stormP) options.stormP = paragraphs.find((p) => /santa ana|wind-driven rain|winter storm|snow|coastal wind/i.test(p)) || optionsP;
  if (!options.securityP) options.securityP = paragraphs.find((p) => /storefront|lockable|after hours|security roll/i.test(p)) || optionsP;
  if (!options.wildfireP) options.wildfireP = (/wildfire|fire/i.test(weatherP) ? weatherP : paragraphs.find((p) => /wildfire-resistant|wildfire shutter/i.test(p))) || optionsP;

  const introParas = [];
  const skipIntro = (p) =>
    !p ||
    p === heroBody ||
    /©|Request a quote:|Phone:|areas we quote:|neighborhoods we quote|communities we quote|Contact Inferno-Roll/i.test(p) ||
    faqs.some((f) => f.a === p);
  if (heroBody && heroBody.length > 140 && heroBody !== weatherP) {
    const sentences = heroBody.split(/(?<=\.)\s+/).filter(Boolean);
    if (sentences.length >= 3) {
      introParas.push(sentences.slice(0, Math.ceil(sentences.length / 3)).join(' '));
      introParas.push(sentences.slice(Math.ceil(sentences.length / 3), Math.ceil((2 * sentences.length) / 3)).join(' '));
      introParas.push(sentences.slice(Math.ceil((2 * sentences.length) / 3)).join(' '));
    }
  }
  paragraphs.forEach((p) => {
    if (introParas.length >= 3) return;
    if (!skipIntro(p) && !introParas.includes(p)) introParas.push(p);
  });
  while (introParas.length < 3) introParas.push(introParas[introParas.length - 1] || weatherP || heroBody);

  const leftover = [];
  contentMods.forEach((mod) => {
    const d = decode(fixAddress(mod.params.html || ''));
    const firstH2 = d.querySelector('h2');
    if (!firstH2) return;
    const before = document.createElement('div');
    let node = d.firstChild;
    while (node && node !== firstH2 && !(node.contains && node.contains(firstH2))) {
      before.appendChild(node.cloneNode(true));
      node = node.nextSibling;
    }
    if (before.textContent.replace(/\s+/g, ' ').trim().length > 40) leftover.push({ title: '', html: before.innerHTML });
  });
  if (weatherHeadingEl) {
    const wrap = document.createElement('div');
    let n = weatherHeadingEl.nextElementSibling;
    let skippedFirstP = false;
    while (n && n.tagName !== 'H2' && n.tagName !== 'H3') {
      if (!skippedFirstP && n.tagName === 'P') {
        skippedFirstP = true;
        n = n.nextElementSibling;
        continue;
      }
      wrap.appendChild(n.cloneNode(true));
      n = n.nextElementSibling;
    }
    if (wrap.textContent.replace(/\s+/g, ' ').trim() || wrap.querySelector('img')) leftover.push({ title: '', html: wrap.innerHTML });
  }
  [...root.querySelectorAll('h2')].forEach((h2) => {
    const title = h2.textContent.replace(/\s+/g, ' ').trim();
    if (!title || title === weatherH2 || title === optionsH2 || /question|why /i.test(title)) return;
    const wrap = document.createElement('div');
    let n = h2.nextElementSibling;
    while (n && n.tagName !== 'H2') {
      wrap.appendChild(n.cloneNode(true));
      n = n.nextElementSibling;
    }
    leftover.push({ title, html: wrap.innerHTML });
  });
  contentMods.forEach((mod) => {
    const html = fixAddress(mod.params.html || '');
    if (/irw-cmp|irw-fire|Shutters open|Shutters closed/i.test(html) && !leftover.some((item) => /irw-cmp|Shutters open/i.test(item.html))) {
      leftover.unshift({ title: '', html });
    }
  });

  const whyH2 = h2s.find((h) => /^why /i.test(h));
  const whyHeadingEl = whyH2 ? [...root.querySelectorAll('h2')].find((el) => el.textContent.replace(/\s+/g, ' ').trim() === whyH2) : null;
  const whyHtml = [];
  if (whyHeadingEl) {
    let n = whyHeadingEl.nextElementSibling;
    while (n && n.tagName !== 'H2') {
      whyHtml.push(n.outerHTML);
      n = n.nextElementSibling;
    }
  }

  const faqH2 = (faqMod && faqMod.params.section_heading) || h2s.find((h) => /question/i.test(h)) || `Roll shutter questions from ${city.city} property owners`;
  const quoteH2 = fixAddress((formIntro && (formIntro.params.heading || formIntro.params.section_heading)) || `Request a quote for your ${city.city} property`);
  const quoteSupport = formIntro && formIntro.params.supporting_copy ? textOf(formIntro.params.supporting_copy) : '';
  const htmlTitle = original.html_title || original.htmlTitle;
  const metaDescription = fixAddress(original.meta_description || original.metaDescription || '');

  const layout = JSON.parse(JSON.stringify(sf.layoutSections));
  const heroUrl = images[0];
  productA = productA || images[1] || images[0];
  productB = productB || images[2] || images[1] || images[0];
  const extraImages = images.filter((url) => url !== heroUrl && url !== productA && url !== productB);

  const meta = layout.main_content.rowMetaData || [];
  if (meta[0] && meta[0].styles) {
    if (meta[0].styles.backgroundImage) meta[0].styles.backgroundImage.imageUrl = heroUrl;
    const layers = meta[0].styles.breakpointStyles && meta[0].styles.breakpointStyles.default && meta[0].styles.breakpointStyles.default.backgroundLayers;
    if (Array.isArray(layers)) {
      layers.forEach((layer) => {
        if (layer && layer.imageUrl) layer.imageUrl = heroUrl;
      });
    }
  }

  const modules = [];
  findModules(layout.main_content, modules);
  const hero = modules.find((m) => m.id === 'main_content-module-2');
  const rich = modules.find((m) => m.id === 'main_content-module-14');
  const faq = modules.find((m) => m.id === 'main_content-module-17');
  const quote = modules.find((m) => m.id === 'main_content-module-21');
  if (!hero || !rich || !faq || !quote) throw new Error('Missing SF modules');

  hero.params.eyebrow = heroEyebrow;
  hero.params.headline = heroHeadline;
  const heroParagraphs = [...decode(heroBodyHtml).querySelectorAll('p')].map((p) => p.innerHTML.trim()).filter(Boolean);
  const heroCopyHtml = (heroParagraphs.length ? heroParagraphs : [esc(heroBody)])
    .map((p, idx) => `<p style="font-size:20px;line-height:1.6;margin:0 0 ${idx === heroParagraphs.length - 1 ? 24 : 12}px;">${p}</p>`)
    .join('');
  hero.params.body_copy = hero.params.body_copy.replace(
    /<p style="font-size:20px;line-height:1.6;margin:0 0 24px;">[\s\S]*?<\/p>/,
    heroCopyHtml
  );
  if (hero.params.hero_image) {
    hero.params.hero_image.src = heroUrl;
    hero.params.hero_image.alt = heroHeadline;
  }

  let html = rich.params.html;
  html = html.replace(
    /<p style="font-size: 16px; line-height: 1.75; margin: 0 0 16px;">[\s\S]*?<\/p>\n<p style="font-size: 16px; line-height: 1.75; margin: 0 0 16px;">[\s\S]*?<\/p>\n<p style="font-size: 16px; line-height: 1.75; margin: 0 0 16px;">[\s\S]*?<\/p>/,
    introParas.slice(0, 3).map((p) => `<p style="font-size: 16px; line-height: 1.75; margin: 0 0 16px;">${esc(p)}</p>`).join('\n')
  );
  html = html.replace('Roll shutters for San Francisco weather and city streets', esc(weatherH2));
  html = html.replace(
    'West-facing windows and doors take a beating from Pacific wind and winter storms. Storefronts and ground-floor openings across the city need a practical way to lock up after hours. We cover both with the same team and product lines.',
    esc(weatherP)
  );
  html = html.replace('San Francisco neighborhoods we quote', esc(hoodsTitle));
  html = html.replace(
    /<ul class="sf-hoods"[\s\S]*?<\/ul>/,
    `<ul class="sf-hoods" style="list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column;">\n${hoods
      .map((text) => `<li style="display: flex; align-items: center; gap: 12px; padding: 11px 10px; border-top: 1px solid #F0EBE2; border-radius: 8px; font-size: 16px; font-weight: 400; line-height: 1.4; color: #1e293b; transition: background-color .2s ease;">${pinSvg()} ${esc(text)}</li>`)
      .join('\n')}\n</ul>`
  );
  html = html.replace('Roll shutter options for San Francisco properties', esc(optionsH2));
  html = html.replace('Most San Francisco projects start with security or storm protection. Here’s how each line usually fits.', esc(optionsP));
  html = html.replace('<h3>Storm and wind protection</h3>', `<h3>${esc(options.stormTitle)}</h3>`);
  html = html.replace(
    'Hurricane, storm, and snow protection roll shutters help close up west-facing and ridge-top openings against Pacific wind, wind-driven rain, and winter storm debris. They’re a practical option for homes that take the full force of onshore weather.',
    esc(options.stormP)
  );
  html = html.replace('<h3>Security roll shutters (standard and heavy-duty)</h3>', `<h3>${esc(options.securityTitle)}</h3>`);
  html = html.replace(
    'Standard and heavy-duty security roll shutters give storefronts, garages, ground-floor windows, and commercial doors a lockable layer over glass. Most commercial jobs in the city start here.',
    esc(options.securityP)
  );
  html = html.replace('<h3>Wildfire protection</h3>', `<h3>${esc(options.wildfireTitle)}</h3>`);
  html = html.replace(
    'Wildfire-resistant roll shutters add a closable barrier over windows and doors for owners near open space or wooded areas, or for people who want one system across multiple properties. We’ll show you the documented specifications for the configuration that matches your openings.',
    esc(options.wildfireP)
  );
  html = html.replaceAll('https://247352385.fs1.hubspotusercontent-na2.net/hubfs/247352385/roll-shutters-poolside-patio-beige.jpg', '___PRODUCT_A___');
  html = html.replaceAll('https://247352385.fs1.hubspotusercontent-na2.net/hubfs/247352385/roll-shutters-stone-entry-beige.jpg', '___PRODUCT_B___');
  html = html.replaceAll('___PRODUCT_A___', productA);
  html = html.replaceAll('___PRODUCT_B___', productB);
  html = html.replace('alt="Roll shutters closed over a covered patio beside a pool"', `alt="${esc(heroHeadline)}"`);
  html = html.replace('alt="Roll shutters over a window and door framed by stone columns"', `alt="${esc(heroHeadline)}"`);

  leftover.forEach((sec) => {
    html += `\n<section style="box-sizing:border-box;width:100%;margin:0 auto 24px;padding:40px;background:#fff;border:1px solid #e5e0d7;border-radius:12px;">${
      sec.title ? `<h2 style="margin:0 0 12px;font-size:28px;line-height:1.25;color:#001a3d;">${esc(sec.title)}</h2>` : ''
    }<div style="font-size:16px;line-height:1.75;color:#334155;">${sec.html}</div></section>`;
  });
  if (extraImages.length) {
    html += `\n<section style="box-sizing:border-box;width:100%;margin:0 auto 24px;padding:24px;background:#fff;border:1px solid #e5e0d7;border-radius:12px;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr));gap:16px;">${extraImages
      .map((url) => `<img src="${url}" alt="${esc(heroHeadline)}" style="width:100%;height:280px;object-fit:cover;border-radius:12px;display:block;">`)
      .join('')}</section>`;
  }
  if (whyH2) {
    html += `\n<section style="box-sizing:border-box;width:100%;margin:0 auto 24px;padding:40px;background:#f5f2ec;border:1px solid #e5e0d7;border-radius:12px;"><h2 style="margin:0 0 12px;font-size:28px;line-height:1.25;color:#001a3d;">${esc(whyH2)}</h2><div style="color:#334155;line-height:1.7;">${whyHtml.join('')}</div></section>`;
  }
  rich.params.html = html;

  const faqCards = faqs
    .map((f) => `<article class="sb-question"><h3>${esc(f.q)}</h3><p>${esc(f.a).replace('(888) 999-8809', '<a href="tel:+18889998809">(888) 999-8809</a>')}</p></article>`)
    .join('');
  faq.params.section_html = `<section id="sb-faq" class="sb-card sb-faq"><div class="sb-head"><h2>${esc(faqH2)}</h2><div class="sb-bar" aria-hidden="true"></div></div><div class="sb-faq-grid">${faqCards}</div></section>`;

  quote.params.section_html = quote.params.section_html.replace('Request a quote for your San Francisco property', esc(quoteH2));
  if (quoteSupport) {
    quote.params.section_html = quote.params.section_html.replace(
      'Tell us which windows, doors, or storefront openings you want to protect and the neighborhood. We’ll follow up with options and pricing—usually within one business day. Prefer to talk? Call <a style="color:#C2410C;text-decoration:underline;text-underline-offset:3px" href="tel:+18889998809">(888) 999-8809</a>.',
      esc(quoteSupport).replace('(888) 999-8809', '<a style="color:#C2410C;text-decoration:underline;text-underline-offset:3px" href="tel:+18889998809">(888) 999-8809</a>')
    );
  }

  let headHtml = sf.headHtml
    .replaceAll('San Francisco, CA', city.cityState)
    .replaceAll('San Francisco', city.city)
    .replaceAll('roll-shutters-san-francisco-ca', city.slug)
    .replaceAll('Roll Shutters in San Francisco, CA | Inferno-Roll Shutters', htmlTitle);
  headHtml = fixAddress(headHtml);

  const payload = {
    layoutSections: layout,
    headHtml,
    templatePath: sf.templatePath,
    htmlTitle,
    metaDescription,
    pageTitle: htmlTitle,
    title: htmlTitle,
  };

  const put = await fetch(`https://app-na2.hubspot.com/content/api/v4/landing-pages/${city.id}?portalId=247352385`, {
    method: 'PUT',
    credentials: 'include',
    headers,
    body: JSON.stringify(payload),
  });
  const putText = await put.text();
  if (!put.ok) throw new Error(`PUT ${city.id} failed: ${put.status} ${putText.slice(0, 500)}`);

  const verify = await getJson(`https://app-na2.hubspot.com/content/api/v4/landing-pages/${city.id}?portalId=247352385`);
  const blob = JSON.stringify(verify.layoutSections);
  return {
    id: verify.id,
    slug: verify.slug,
    state: verify.state,
    isDraft: verify.isDraft,
    htmlTitle: verify.htmlTitle,
    previewKey: verify.previewKey,
    heroUrl,
    productA,
    productB,
    extraImages,
    faqCount: faqs.length,
    faqSample: faqs[0] ? faqs[0].q : '',
    hoodCount: hoods.length,
    optionsH2,
    stormTitle: options.stormTitle,
    leftover: leftover.map((item) => item.title || 'original-html'),
    hasHero: blob.includes(heroUrl),
    leftover228: /228 Macdonald/.test(blob + (verify.headHtml || '') + (verify.metaDescription || '')),
  };
};

window.restoreAllCityOriginals = async function restoreAllCityOriginals(cities) {
  const results = [];
  for (const city of cities) {
    try {
      results.push(await window.restoreCityOriginals(city));
    } catch (e) {
      results.push({ slug: city.slug, error: String((e && e.message) || e) });
    }
  }
  return results;
};
