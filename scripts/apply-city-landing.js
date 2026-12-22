window.applyCityLanding = async function(city) {
  const csrf = decodeURIComponent((document.cookie.match(/(?:^|; )hubspotapi-csrf=([^;]+)/) || [])[1] || '');
  const headers = {
    Accept: 'application/json',
    'Content-Type': 'application/json',
    'X-HubSpot-CSRF-hubspotapi': csrf,
  };

  async function getPage(id) {
    const r = await fetch(`https://app-na2.hubspot.com/content/api/v4/landing-pages/${id}?portalId=247352385`, {
      credentials: 'include',
      headers: { Accept: 'application/json', 'X-HubSpot-CSRF-hubspotapi': csrf },
    });
    if (!r.ok) throw new Error(`GET ${id} failed: ${r.status} ${await r.text()}`);
    return r.json();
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

  function hoodItem(text) {
    return `<li style="display: flex; align-items: center; gap: 12px; padding: 11px 10px; border-top: 1px solid #F0EBE2; border-radius: 8px; font-size: 16px; font-weight: 400; line-height: 1.4; color: #1e293b; transition: background-color .2s ease;">${pinSvg()} ${esc(text)}</li>`;
  }

  function buildRichText(sfHtml, city) {
    let html = sfHtml;
    html = html.replace(
      /<p style="font-size: 16px; line-height: 1.75; margin: 0 0 16px;">[\s\S]*?<\/p>\n<p style="font-size: 16px; line-height: 1.75; margin: 0 0 16px;">[\s\S]*?<\/p>\n<p style="font-size: 16px; line-height: 1.75; margin: 0 0 16px;">[\s\S]*?<\/p>/,
      city.intro.map((p) => `<p style="font-size: 16px; line-height: 1.75; margin: 0 0 16px;">${esc(p)}</p>`).join('\n')
    );
    html = html.replace('Roll shutters for San Francisco weather and city streets', esc(city.weatherH2));
    html = html.replace(
      'West-facing windows and doors take a beating from Pacific wind and winter storms. Storefronts and ground-floor openings across the city need a practical way to lock up after hours. We cover both with the same team and product lines.',
      esc(city.weatherP)
    );
    html = html.replace('San Francisco neighborhoods we quote', esc(city.hoodsTitle));
    html = html.replace(
      /<ul class="sf-hoods"[\s\S]*?<\/ul>/,
      `<ul class="sf-hoods" style="list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column;">\n${city.hoods.map(hoodItem).join('\n')}\n</ul>`
    );
    html = html.replace('Roll shutter options for San Francisco properties', esc(city.optionsH2));
    html = html.replace('Most San Francisco projects start with security or storm protection. Here’s how each line usually fits.', esc(city.optionsP));
    html = html.replace(
      'Hurricane, storm, and snow protection roll shutters help close up west-facing and ridge-top openings against Pacific wind, wind-driven rain, and winter storm debris. They’re a practical option for homes that take the full force of onshore weather.',
      esc(city.stormP)
    );
    html = html.replace(
      'Standard and heavy-duty security roll shutters give storefronts, garages, ground-floor windows, and commercial doors a lockable layer over glass. Most commercial jobs in the city start here.',
      esc(city.securityP)
    );
    html = html.replace(
      'Wildfire-resistant roll shutters add a closable barrier over windows and doors for owners near open space or wooded areas, or for people who want one system across multiple properties. We’ll show you the documented specifications for the configuration that matches your openings.',
      esc(city.wildfireP)
    );
    return html;
  }

  function buildFaq(city) {
    const cards = city.faqs
      .map((f) => `<article class="sb-question"><h3>${esc(f.q)}</h3><p>${esc(f.a).replace('(888) 999-8809', '<a href="tel:+18889998809">(888) 999-8809</a>')}</p></article>`)
      .join('');
    return `<section id="sb-faq" class="sb-card sb-faq"><div class="sb-head"><h2>${esc(city.faqH2)}</h2><div class="sb-bar" aria-hidden="true"></div></div><div class="sb-faq-grid">${cards}</div></section>`;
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

  const sf = await getPage('445707187931');
  const page = await getPage(city.id);
  const layout = JSON.parse(JSON.stringify(sf.layoutSections));
  const modules = [];
  findModules(layout.main_content, modules);

  const hero = modules.find((m) => m.id === 'main_content-module-2');
  const rich = modules.find((m) => m.id === 'main_content-module-14');
  const faq = modules.find((m) => m.id === 'main_content-module-17');
  const quote = modules.find((m) => m.id === 'main_content-module-21');

  if (!hero || !rich || !faq || !quote) {
    throw new Error('Missing expected San Francisco modules');
  }

  hero.params.eyebrow = city.eyebrow;
  hero.params.headline = city.headline;
  hero.params.body_copy = hero.params.body_copy.replace(
    /<p style="font-size:20px;line-height:1.6;margin:0 0 24px;">[\s\S]*?<\/p>/,
    `<p style="font-size:20px;line-height:1.6;margin:0 0 24px;">${esc(city.heroBody)}</p>`
  );
  rich.params.html = buildRichText(rich.params.html, city);
  faq.params.section_html = buildFaq(city);
  quote.params.section_html = quote.params.section_html.replace(
    'Request a quote for your San Francisco property',
    esc(city.quoteH2)
  );

  let headHtml = sf.headHtml;
  city.faqs.forEach((f, i) => {
    const sfFaq = [
      ['Do you serve San Francisco?', 'Yes. We’re based in Richmond at 230 Macdonald Ave and quote homes and businesses throughout San Francisco.'],
      ['Are roll shutters a good fit for Outer Sunset and Ocean Beach homes?', 'West-facing homes near the ocean deal with strong wind, salt air, and winter storms. Hurricane, storm, and snow protection roll shutters give you a closable layer over those openings. Performance depends on the system and installation, so we’ll walk you through the specs for your setup.'],
      ['Can I put security shutters on my San Francisco storefront?', 'Yes. Security roll shutters come in standard and heavy-duty versions for storefronts and commercial doors. Confirm building, planning, and any historic district requirements with the City and County of San Francisco and your landlord before work begins.'],
      ['Do I need a permit for roll shutters in San Francisco?', 'It depends on the building and where the shutters go. Check with the San Francisco Department of Building Inspection and the Planning Department, especially for street-facing facades and historic buildings.'],
      ['How much do roll shutters cost?', 'It depends on opening sizes, how many openings, the shutter type, and how the system is mounted and operated. Call (888) 999-8809 or request a quote and we’ll give you numbers based on your place.'],
      ['What information helps with a quote?', 'Photos of each opening, rough measurements, the floor each opening is on, and whether you mainly want security, storm protection, or both. Send those with your request and we’ll follow up.'],
    ][i];
    if (sfFaq) {
      headHtml = headHtml.replaceAll(sfFaq[0], f.q).replaceAll(sfFaq[1], f.a);
    }
  });
  headHtml = headHtml
    .replaceAll('San Francisco, CA', city.cityState)
    .replaceAll('San Francisco', city.city)
    .replaceAll('roll-shutters-san-francisco-ca', city.slug)
    .replaceAll('Roll Shutters in San Francisco, CA | Inferno-Roll Shutters', city.htmlTitle);

  const leftover = [];
  const scan = JSON.stringify({ layout, headHtml, htmlTitle: city.htmlTitle, meta: city.metaDescription });
  if (/San Francisco/i.test(scan)) leftover.push('San Francisco');
  if (/228 Macdonald/i.test(scan)) leftover.push('228 Macdonald');
  if (leftover.length) throw new Error('Leftover copy after replace: ' + leftover.join(', '));
  if (city.dryRun) {
    return {
      dryRun: true,
      heroHeadline: hero.params.headline,
      weatherH2: city.weatherH2,
      faqH2: city.faqH2,
      quoteH2: city.quoteH2,
      leftoverSanFrancisco: /San Francisco/i.test(scan),
      headHasCity: headHtml.includes(city.city),
      richHasCity: rich.params.html.includes(city.city),
    };
  }

  const payload = {
    layoutSections: layout,
    headHtml,
    templatePath: sf.templatePath,
    htmlTitle: city.htmlTitle,
    metaDescription: city.metaDescription,
    pageTitle: city.htmlTitle,
    title: city.htmlTitle,
  };

  const put = await fetch(`https://app-na2.hubspot.com/content/api/v4/landing-pages/${city.id}?portalId=247352385`, {
    method: 'PUT',
    credentials: 'include',
    headers,
    body: JSON.stringify(payload),
  });
  const text = await put.text();
  if (!put.ok) throw new Error(`PUT ${city.id} failed: ${put.status} ${text.slice(0, 800)}`);
  const saved = JSON.parse(text);
  return {
    id: saved.id,
    name: saved.name,
    slug: saved.slug,
    state: saved.state || saved.currentState,
    htmlTitle: saved.htmlTitle,
    isDraft: saved.isDraft,
    isPublished: saved.isPublished,
    currentlyPublished: saved.currentlyPublished,
    previewKey: saved.previewKey,
  };
}