"""Render the field guide from the same rows used by the charts."""
from html import escape


def stories(data, photo):
    reports = {r["source_id"]: r["source_url"] for r in data["annual_reports"]}
    rows = sorted((r for r in data["species_year"] if r["series_id"] == "panthera-pardus"),
                  key=lambda r: r["year"])
    top = max(int(r["closing"]) for r in rows)
    bars = ""
    for row in rows:
        year, total = row["year"].replace("-", "–"), int(row["closing"])
        url = escape(reports[row["source_id"]])
        label = f'{year}, {total} leopards, {row["page_type"]} page {row["page"]}'
        bars += f'<a href="{url}" aria-label="{label}"><span>{year}</span><progress aria-label="{year}" max="{top}" value="{total}"></progress><b>{total}</b></a>'
    _, _, img, source, author, license_name, terms = map(escape, photo[:7])
    feature = f"""
    <figure class="field-photo">
      <img src="{img}" alt="Leopard in the Mara, a reference photograph" referrerpolicy="no-referrer" width="500" height="310" fetchpriority="high">
      <figcaption><a href="{source}">Reference photo · {author}</a> · <a href="{terms}">{license_name}</a></figcaption>
    </figure>"""
    panels = [('Inventory', 'Leopards across five inventories',
               'Each bar opens the source report. The first report has conflicting dates. The final count comes from the Central Zoo Authority.',
               f'<div class="year-bars">{bars}</div>', '/species/panthera-pardus.html', 'Explore the leopard profile')]
    for table, key, tab, title, figure, summary, target, link in [
        ('rescues', 'RES003', 'Rescue', 'Three elephants, one journey', 'Tunisia → India',
         'Achtaum, Mina and Kani moved together from a Tunisian park. The report dates the transfer to 1 November 2024. This counts as one account on the map.', 'countries', 'Open the rescue map'),
        ('care', 'CARE027', 'Recovery', 'What does a stay tell us?', 'About 13 months',
         'Madhuri returned to managed care in Kolhapur. The press account estimates her stay at Vantara. How much of that time she spent in treatment remains unknown.', 'timing', 'Compare reported intervals'),
        ('feeding', 'FEED077', 'Food', 'A shared menu for big cats', '8–10 kg',
         'The 2024–25 table groups adult lions and tigers together. It lists meat and supplements on alternate days. Individual care plans may differ.', 'feeding', 'Browse feeding records'),
        ('enclosures', 'SPACE001', 'Space', 'How big was a leopard paddock?', 'About 1,100 m²',
         'The 2022–23 report describes eight enclosures with one paddock each. The area refers to a single paddock. The space available to each animal is unknown.', 'enclosures', 'Compare enclosure records')
    ]:
        row = next(r for r in data[table] if r['record_id'] == key)
        detail = f'<a class="field-value" href="{escape(row["source_url"])}">{figure} ↗</a><small>{key} · {escape(row["locator"])}</small>'
        panels.append((tab, title, summary, detail, '#'+target, link))
    controls, articles = '', ''
    for i,(label,title,summary,detail,url,action) in enumerate(panels):
        controls += f'<a href="#story-{i}" aria-controls="story-{i}">{label}</a>'
        articles += f'<article id="story-{i}"><div><h3>{title}</h3><p>{summary}</p><a href="{url}">{action} →</a></div><div>{detail}</div></article>'
    return feature, f'<div class="story-nav">{controls}</div><div class="story-body" aria-live="polite">{articles}</div>'
