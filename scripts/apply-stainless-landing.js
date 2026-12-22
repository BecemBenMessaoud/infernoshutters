window.applyStainlessLanding = async function applyStainlessLanding() {
  const csrf = decodeURIComponent((document.cookie.match(/(?:^|; )hubspotapi-csrf=([^;]+)/) || [])[1] || '');
  const headers = {
    Accept: 'application/json',
    'Content-Type': 'application/json',
    'X-HubSpot-CSRF-hubspotapi': csrf,
  };

  async function getJson(url) {
    const r = await fetch(url, { credentials: 'include', headers: { Accept: 'application/json', 'X-HubSpot-CSRF-hubspotapi': csrf } });
    if (!r.ok) throw new Error('GET failed: ' + r.status);
    return r.json();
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

  function card(html) {
    return `<section style="box-sizing:border-box;width:100%;margin:0 auto 24px;padding:40px;background:#fff;border:1px solid #e5e0d7;border-radius:16px;box-shadow:0 18px 40px -24px rgba(0,26,61,.22);">${html}</section>`;
  }

  const sf = await getJson('https://app-na2.hubspot.com/content/api/v4/landing-pages/445707187931?portalId=247352385');
  const current = await getJson('https://app-na2.hubspot.com/content/api/v4/landing-pages/446393210610?portalId=247352385');
  const currentBlob = JSON.stringify(current.layoutSections || {});
  if (currentBlob.includes('sf-hero-full-band-tint') && currentBlob.includes('mountain-lodge-black')) {
    throw new Error('Stainless page already has the San Francisco layout; aborting to avoid overwriting original copy');
  }

  const currentMods = [];
  findModules(current.layoutSections.main_content, currentMods);
  const byPath = (part) => currentMods.find((m) => m.params && String(m.params.path || '').includes(part));
  const heroOrig = currentMods.find((m) => m.params && m.params.headline && m.params.body_copy);
  const photosOrig = currentMods.find((m) => m.params && m.params.photo_one && m.params.photo_two);
  const specImgOrig = currentMods.find((m) => m.params && m.params.img && imgSrc(m.params.img).includes('spec-sheet'));
  const htmlMods = currentMods.filter((m) => m.params && m.params.html);
  const furnaceOrig = htmlMods.find((m) => /Put through the furnace/i.test(m.params.html));
  const fitOrig = htmlMods.find((m) => /Where the I RC3 SS fits best/i.test(m.params.html));
  const specOrig = htmlMods.find((m) => /I RC3 SS at a glance/i.test(m.params.html));
  const faqOrig = htmlMods.find((m) => /Stainless steel roll shutter questions/i.test(m.params.html));
  const mfrOrig = htmlMods.find((m) => /Direct from the manufacturer/i.test(m.params.html));
  const quoteOrig = currentMods.find((m) => m.params && /Request a quote for the I RC3 SS/i.test(m.params.heading || ''));
  if (!heroOrig || !photosOrig || !furnaceOrig || !fitOrig || !specOrig || !faqOrig || !mfrOrig || !quoteOrig || !specImgOrig) {
    throw new Error('Could not extract original stainless modules');
  }

  const heroUrl = imgSrc(heroOrig.params.hero_image) || 'https://247352385.fs1.hubspotusercontent-na2.net/hubfs/247352385/landing-page-photos/roll-shutters-mountain-lodge-black.jpg';
  const productA = imgSrc(photosOrig.params.photo_one);
  const productB = imgSrc(photosOrig.params.photo_two);
  const specSheet = imgSrc(specImgOrig.params.img);
  const photoOneAlt = (photosOrig.params.photo_one && photosOrig.params.photo_one.alt) || heroOrig.params.headline;
  const photoTwoAlt = (photosOrig.params.photo_two && photosOrig.params.photo_two.alt) || heroOrig.params.headline;
  const specAlt = (specImgOrig.params.img && specImgOrig.params.img.alt) || 'Inferno-Roll Shutters I RC3 SS Stainless Steel Slat technical specification sheet';

  const heroBodyHtml = heroOrig.params.body_copy || '';
  const heroBody = textOf(heroBodyHtml);
  const sentences = heroBody.split(/(?<=\.)\s+/).filter(Boolean);
  const introParas = sentences.length >= 3
    ? [
        sentences[0],
        sentences[1],
        sentences.slice(2).join(' '),
      ]
    : [heroBody, heroBody, heroBody];

  const fitRoot = decode(fitOrig.params.html);
  const fitH2 = (fitRoot.querySelector('h2') && fitRoot.querySelector('h2').textContent.trim()) || 'Where the I RC3 SS fits best';
  const fitItems = [...fitRoot.querySelectorAll('h3')].map((h3) => {
    const title = h3.textContent.replace(/\s+/g, ' ').trim();
    const copy = h3.nextElementSibling ? h3.nextElementSibling.textContent.replace(/\s+/g, ' ').trim() : '';
    return copy ? title + ' — ' + copy : title;
  });
  const fitClose = [...fitRoot.querySelectorAll('p')].map((p) => p.textContent.replace(/\s+/g, ' ').trim()).filter((p) => /commercial and residential/i.test(p))[0]
    || 'The I RC3 SS is suitable for both commercial and residential applications, including high-security residential doors and windows.';

  const faqRoot = decode(faqOrig.params.html);
  const faqH2 = (faqRoot.querySelector('h2') && faqRoot.querySelector('h2').textContent.trim()) || 'Stainless steel roll shutter questions, answered';
  const faqs = [...faqRoot.querySelectorAll('h3')].map((h3) => {
    const q = h3.textContent.replace(/\s+/g, ' ').trim();
    let aHtml = '';
    let n = h3.nextElementSibling;
    while (n && n.tagName !== 'H3' && n.tagName !== 'H2') {
      aHtml += n.innerHTML;
      n = n.nextElementSibling;
    }
    return { q, aHtml: aHtml.trim() };
  }).filter((f) => f.q && f.aHtml);
  if (faqs.length < 11) throw new Error('Expected 11 original FAQs, found ' + faqs.length);

  const htmlTitle = current.htmlTitle;
  const metaDescription = current.metaDescription;
  const quoteH2 = quoteOrig.params.heading;
  const quoteSupportHtml = quoteOrig.params.supporting_copy || '';

  const layout = JSON.parse(JSON.stringify(sf.layoutSections));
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

  hero.params.eyebrow = heroOrig.params.eyebrow;
  hero.params.headline = heroOrig.params.headline;
  const heroParagraphs = [...decode(heroBodyHtml).querySelectorAll('p')].map((p) => p.innerHTML.trim()).filter(Boolean);
  const heroCopyHtml = (heroParagraphs.length ? heroParagraphs : [esc(heroBody)])
    .map((p, idx) => `<p style="font-size:20px;line-height:1.6;margin:0 0 ${idx === heroParagraphs.length - 1 ? 24 : 12}px;">${p}</p>`)
    .join('');
  hero.params.body_copy = hero.params.body_copy.replace(
    /<p style="font-size:20px;line-height:1.6;margin:0 0 24px;">[\s\S]*?<\/p>/,
    heroCopyHtml
  );
  if (hero.params.hero_image) {
    hero.params.hero_image.src = '';
    hero.params.hero_image.alt = '';
  }

  let html = rich.params.html;
  html = html.replace(
    /<p style="font-size: 16px; line-height: 1.75; margin: 0 0 16px;">[\s\S]*?<\/p>\n<p style="font-size: 16px; line-height: 1.75; margin: 0 0 16px;">[\s\S]*?<\/p>\n<p style="font-size: 16px; line-height: 1.75; margin: 0 0 16px;">[\s\S]*?<\/p>/,
    introParas.map((p) => `<p style="font-size: 16px; line-height: 1.75; margin: 0 0 16px;">${esc(p)}</p>`).join('\n')
  );
  html = html.replace('Roll shutters for San Francisco weather and city streets', esc(fitH2));
  html = html.replace(
    'West-facing windows and doors take a beating from Pacific wind and winter storms. Storefronts and ground-floor openings across the city need a practical way to lock up after hours. We cover both with the same team and product lines.',
    esc(fitClose)
  );
  html = html.replace('San Francisco neighborhoods we quote', esc(fitH2));
  html = html.replace(
    /<ul class="sf-hoods"[\s\S]*?<\/ul>/,
    `<ul class="sf-hoods" style="list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column;">\n${fitItems
      .map((text) => `<li style="display: flex; align-items: flex-start; gap: 12px; padding: 11px 10px; border-top: 1px solid #F0EBE2; border-radius: 8px; font-size: 16px; font-weight: 400; line-height: 1.4; color: #1e293b; transition: background-color .2s ease;">${pinSvg()} <span>${esc(text)}</span></li>`)
      .join('\n')}\n</ul>`
  );
  html = html.replace('Roll shutter options for San Francisco properties', esc(photosOrig.params.heading));
  html = html.replace(
    'Most San Francisco projects start with security or storm protection. Here’s how each line usually fits.',
    esc(textOf(photosOrig.params.intro_copy))
  );
  html = html.replace('<h3>Storm and wind protection</h3>', `<h3>${esc(photosOrig.params.step_one_title)}</h3>`);
  html = html.replace(
    'Hurricane, storm, and snow protection roll shutters help close up west-facing and ridge-top openings against Pacific wind, wind-driven rain, and winter storm debris. They’re a practical option for homes that take the full force of onshore weather.',
    esc(textOf(photosOrig.params.step_one_copy))
  );
  html = html.replace('<h3>Security roll shutters (standard and heavy-duty)</h3>', `<h3>${esc(photosOrig.params.step_two_title)}</h3>`);
  html = html.replace(
    'Standard and heavy-duty security roll shutters give storefronts, garages, ground-floor windows, and commercial doors a lockable layer over glass. Most commercial jobs in the city start here.',
    esc(textOf(photosOrig.params.step_two_copy))
  );
  html = html.replace('<h3>Wildfire protection</h3>', `<h3>${esc(photosOrig.params.step_three_title)}</h3>`);
  html = html.replace(
    'Wildfire-resistant roll shutters add a closable barrier over windows and doors for owners near open space or wooded areas, or for people who want one system across multiple properties. We’ll show you the documented specifications for the configuration that matches your openings.',
    esc(textOf(photosOrig.params.step_three_copy))
  );
  html = html.replaceAll('https://247352385.fs1.hubspotusercontent-na2.net/hubfs/247352385/roll-shutters-poolside-patio-beige.jpg', '___PRODUCT_A___');
  html = html.replaceAll('https://247352385.fs1.hubspotusercontent-na2.net/hubfs/247352385/roll-shutters-stone-entry-beige.jpg', '___PRODUCT_B___');
  html = html.replaceAll('___PRODUCT_A___', productA);
  html = html.replaceAll('___PRODUCT_B___', productB);
  html = html.replace('alt="Roll shutters closed over a covered patio beside a pool"', `alt="${esc(photoOneAlt)}"`);
  html = html.replace('alt="Roll shutters over a window and door framed by stone columns"', `alt="${esc(photoTwoAlt)}"`);

  html += '\n' + card(`<div style="font-size:16px;line-height:1.75;color:#334155;">${fixAddress(furnaceOrig.params.html)}</div>`);
  html += '\n' + card(`<div style="font-size:16px;line-height:1.75;color:#334155;">${fixAddress(specOrig.params.html)}<p style="margin:16px 0 0;"><img src="${specSheet}" alt="${esc(specAlt)}" style="display:block;width:100%;max-width:900px;height:auto;border-radius:12px;"></p></div>`);
  html += '\n' + card(`<div style="font-size:16px;line-height:1.75;color:#334155;">${fixAddress(mfrOrig.params.html)}</div>`);
  rich.params.html = html;

  faq.params.section_html = `<section id="sb-faq" class="sb-card sb-faq"><div class="sb-head"><h2>${esc(faqH2)}</h2><div class="sb-bar" aria-hidden="true"></div></div><div class="sb-faq-grid">${faqs
    .map((f) => `<article class="sb-question"><h3>${esc(f.q)}</h3><p>${f.aHtml}</p></article>`)
    .join('')}</div></section>`;

  quote.params.section_html = quote.params.section_html.replace('Request a quote for your San Francisco property', esc(quoteH2));
  const quoteSupportText = textOf(quoteSupportHtml);
  if (quoteSupportText) {
    quote.params.section_html = quote.params.section_html.replace(
      'Tell us which windows, doors, or storefront openings you want to protect and the neighborhood. We’ll follow up with options and pricing—usually within one business day. Prefer to talk? Call <a style="color:#C2410C;text-decoration:underline;text-underline-offset:3px" href="tel:+18889998809">(888) 999-8809</a>.',
      esc(quoteSupportText)
        .replace('(888) 999-8809', '<a style="color:#C2410C;text-decoration:underline;text-underline-offset:3px" href="tel:+18889998809">(888) 999-8809</a>')
        .replace('infernoshutters.com/quote', '<a href="https://www.infernoshutters.com/quote">infernoshutters.com/quote</a>')
    );
  }

  let headHtml = fixAddress(current.headHtml || '')
    .replaceAll(
      'https://247352385.fs1.hubspotusercontent-na2.net/hubfs/247352385/roll-shutters-outdoor-kitchen-charcoal.jpg',
      heroUrl
    );
  const sfHead = sf.headHtml || '';
  const sfStyles = sfHead.includes('<style>') ? sfHead.slice(sfHead.indexOf('<style>')) : '';
  if (sfStyles && !headHtml.includes('favicon-Picsart-BackgroundRemover.png')) headHtml += sfStyles;

  const leftover = [];
  const scan = JSON.stringify({ layout, headHtml, htmlTitle, metaDescription });
  if (/San Francisco/i.test(scan)) leftover.push('San Francisco');
  if (/228 Macdonald/i.test(scan)) leftover.push('228 Macdonald');
  if (/outdoor-kitchen-charcoal/.test(scan)) leftover.push('SF leftover image');
  if (/stone-entry-beige/.test(scan)) leftover.push('SF stone-entry image');
  if (!scan.includes('mountain-lodge-black')) leftover.push('missing mountain-lodge hero');
  if (!scan.includes('hillside-home-charcoal')) leftover.push('missing hillside photo');
  if (!scan.includes('poolside-patio-beige')) leftover.push('missing poolside photo');
  if (!scan.includes('inferno-roll-i-rc3-ss-spec-sheet')) leftover.push('missing spec sheet');
  if (leftover.length) throw new Error('Leftover after replace: ' + leftover.join(', '));

  const payload = {
    layoutSections: layout,
    headHtml,
    templatePath: sf.templatePath,
    htmlTitle,
    metaDescription,
    pageTitle: htmlTitle,
    title: htmlTitle,
  };

  const put = await fetch('https://app-na2.hubspot.com/content/api/v4/landing-pages/446393210610?portalId=247352385', {
    method: 'PUT',
    credentials: 'include',
    headers,
    body: JSON.stringify(payload),
  });
  const putText = await put.text();
  if (!put.ok) throw new Error('PUT failed: ' + put.status + ' ' + putText.slice(0, 500));

  const verify = await getJson('https://app-na2.hubspot.com/content/api/v4/landing-pages/446393210610?portalId=247352385');
  const blob = JSON.stringify(verify.layoutSections);
  return {
    id: verify.id,
    slug: verify.slug,
    state: verify.state,
    isDraft: verify.isDraft,
    htmlTitle: verify.htmlTitle,
    previewKey: verify.previewKey,
    faqCount: faqs.length,
    hasHero: blob.includes('roll-shutters-mountain-lodge-black.jpg'),
    hasHillside: blob.includes('roll-shutters-hillside-home-charcoal.jpg'),
    hasPoolside: blob.includes('roll-shutters-poolside-patio-beige.jpg'),
    hasSpec: blob.includes('inferno-roll-i-rc3-ss-spec-sheet.png'),
    hasStoneEntry: blob.includes('roll-shutters-stone-entry-beige.jpg'),
    leftover228: /228 Macdonald/.test(blob + (verify.headHtml || '')),
    leftoverSf: /San Francisco/.test(blob + (verify.headHtml || '')),
    hasSfLayout: blob.includes('sf-hero-full-band-tint'),
    hasProductSchema: /"@type":"Product"/.test(verify.headHtml || ''),
  };
};
