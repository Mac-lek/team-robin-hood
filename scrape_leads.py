"""
CaesarCRM Lead Scraper
Targets: Staffing & Recruiting | Marketing Agencies | Insurance | Real Estate
Sources: Manta.com + YellowPages.com
Output:  leads_caesarcrm.xlsx

Usage:
  pip install requests beautifulsoup4 lxml openpyxl
  python scrape_leads.py
"""

import re
import time
import random
import requests
from bs4 import BeautifulSoup
from urllib.parse import urlparse
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment

# ─────────────────────────────────────────────────────────────
# CONFIG
# ─────────────────────────────────────────────────────────────
TARGET_TOTAL = 1000

HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
        "AppleWebKit/537.36 (KHTML, like Gecko) "
        "Chrome/124.0.0.0 Safari/537.36"
    ),
    "Accept-Language": "en-US,en;q=0.9",
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8",
    "Referer": "https://www.google.com/",
}

EMAIL_RE = re.compile(
    r"[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}"
)

JUNK_EMAIL_PARTS = [
    "example", "domain", "youremail", "email@", "@sentry", "@wix",
    "@wordpress", ".png", ".jpg", ".gif", "@schema", "@shuriken",
    "noreply", "no-reply", "donotreply", "@2x", "placeholder",
]

CITIES = [
    "dallas-tx", "phoenix-az", "tampa-fl", "nashville-tn",
    "charlotte-nc", "columbus-oh", "new-york-ny", "los-angeles-ca",
    "chicago-il", "houston-tx", "atlanta-ga", "denver-co",
    "austin-tx", "miami-fl", "seattle-wa", "san-antonio-tx",
]

# (search_term, display_industry, source, max_pages)
SEARCHES = [
    # Manta
    ("staffing+agency",          "Staffing & Recruiting", "manta", 10),
    ("recruiting+firm",          "Staffing & Recruiting", "manta",  6),
    ("digital+marketing+agency", "Marketing Agency",      "manta", 10),
    ("creative+agency",          "Marketing Agency",      "manta",  6),
    ("insurance+agency",         "Insurance",             "manta", 10),
    ("insurance+broker",         "Insurance",             "manta",  5),
    ("real+estate+brokerage",    "Real Estate",           "manta",  8),
    ("real+estate+team",         "Real Estate",           "manta",  5),
    # YellowPages
    ("staffing-agencies",        "Staffing & Recruiting", "yp",     6),
    ("marketing-agencies",       "Marketing Agency",      "yp",     6),
    ("insurance-agents",         "Insurance",             "yp",     6),
    ("real-estate-brokers",      "Real Estate",           "yp",     6),
]

# ─────────────────────────────────────────────────────────────
# SCRAPERS
# ─────────────────────────────────────────────────────────────

def get(url, session, timeout=15):
    try:
        r = session.get(url, timeout=timeout)
        if r.status_code == 200:
            return r.text
    except Exception as e:
        print(f"    GET error: {e}")
    return None


def extract_domain(url_str):
    if not url_str:
        return ""
    try:
        if "://" not in url_str:
            url_str = "https://" + url_str
        return urlparse(url_str).netloc.replace("www.", "").strip()
    except Exception:
        return ""


def scrape_manta(session, term, industry, max_pages):
    leads = []
    for page in range(1, max_pages + 1):
        url = f"https://www.manta.com/search?search={term}&pg={page}"
        html = get(url, session)
        if not html:
            break
        soup = BeautifulSoup(html, "lxml")

        # Manta result cards
        cards = soup.select("article.card-result")
        if not cards:
            cards = soup.select("div.search-results li, ul.results li")
        if not cards:
            # Try generic result blocks
            cards = soup.find_all("div", class_=re.compile(r"result|listing|card", re.I))
        if not cards:
            print(f"    No cards found on page {page} — stopping")
            break

        for card in cards:
            name_el = card.select_one("h2, h3, a.company-name, a[class*='name']")
            if not name_el:
                continue
            name = name_el.get_text(strip=True)
            if not name:
                continue

            # Website link
            site_el = card.select_one("a[href*='http']:not([href*='manta.com'])")
            website = site_el["href"] if site_el else ""
            domain = extract_domain(website)

            leads.append({
                "company": name,
                "industry": industry,
                "domain": domain,
                "website": website,
                "founder": "",
                "email": "",
            })

        time.sleep(random.uniform(1.5, 3.0))
    return leads


def scrape_yp(session, term, industry, max_pages):
    leads = []
    sampled_cities = random.sample(CITIES, min(6, len(CITIES)))
    for city in sampled_cities:
        for page in range(1, max_pages + 1):
            url = f"https://www.yellowpages.com/{city}/{term}?page={page}"
            html = get(url, session)
            if not html:
                break
            soup = BeautifulSoup(html, "lxml")

            cards = soup.select("div.v-card, div.result, div[class*='listing']")
            if not cards:
                break

            for card in cards:
                name_el = card.select_one(
                    "a.business-name, h2.n span, h2.business-name, "
                    "span.business-name, a[class*='business']"
                )
                if not name_el:
                    continue
                name = name_el.get_text(strip=True)
                if not name:
                    continue

                site_el = card.select_one(
                    "a.track-visit-website, a[class*='website'], a[href*='http']:not([href*='yellowpages'])"
                )
                website = site_el["href"] if site_el else ""
                domain = extract_domain(website)

                leads.append({
                    "company": name,
                    "industry": industry,
                    "domain": domain,
                    "website": website,
                    "founder": "",
                    "email": "",
                })

            time.sleep(random.uniform(1.5, 3.0))
    return leads


# ─────────────────────────────────────────────────────────────
# EMAIL DISCOVERY
# ─────────────────────────────────────────────────────────────

def clean_emails(raw):
    return [
        e for e in raw
        if not any(j in e.lower() for j in JUNK_EMAIL_PARTS)
        and len(e) < 80
    ]


def find_email(session, domain):
    if not domain:
        return ""
    paths = ["", "/contact", "/contact-us", "/about", "/about-us", "/team", "/staff"]
    for path in paths:
        url = f"https://{domain}{path}"
        html = get(url, session, timeout=10)
        if html:
            emails = clean_emails(EMAIL_RE.findall(html))
            if emails:
                # Prefer personal over generic
                personal = [
                    e for e in emails
                    if not any(
                        e.lower().startswith(g)
                        for g in ["info", "contact", "hello", "support", "admin", "office", "sales", "enquiry"]
                    )
                ]
                return personal[0] if personal else emails[0]
        time.sleep(0.4)
    return ""


# ─────────────────────────────────────────────────────────────
# DEDUP + FILTER
# ─────────────────────────────────────────────────────────────

def dedupe(leads):
    seen = set()
    out = []
    for l in leads:
        key = l["company"].lower().strip()
        if key and key not in seen:
            seen.add(key)
            out.append(l)
    return out


# ─────────────────────────────────────────────────────────────
# EXCEL EXPORT
# ─────────────────────────────────────────────────────────────

def export_excel(leads, path="leads_caesarcrm.xlsx"):
    wb = Workbook()
    ws = wb.active
    ws.title = "CaesarCRM Leads"

    cols = ["Company Name", "Industry", "Company Domain", "Founder Name", "Email Address"]
    hdr_fill = PatternFill("solid", fgColor="1F3864")
    hdr_font = Font(bold=True, color="FFFFFF", size=11, name="Calibri")
    alt_fill = PatternFill("solid", fgColor="DCE6F1")

    for col, h in enumerate(cols, 1):
        cell = ws.cell(row=1, column=col, value=h)
        cell.font = hdr_font
        cell.fill = hdr_fill
        cell.alignment = Alignment(horizontal="center", vertical="center")
    ws.row_dimensions[1].height = 22

    col_widths = [38, 26, 32, 26, 36]
    for i, w in enumerate(col_widths, 1):
        ws.column_dimensions[ws.cell(row=1, column=i).column_letter].width = w

    for row_idx, lead in enumerate(leads, 2):
        row_data = [
            lead["company"],
            lead["industry"],
            lead["domain"],
            lead["founder"],
            lead["email"],
        ]
        for col, val in enumerate(row_data, 1):
            cell = ws.cell(row=row_idx, column=col, value=val)
            if row_idx % 2 == 0:
                cell.fill = alt_fill
            cell.alignment = Alignment(vertical="center")

    ws.freeze_panes = "A2"
    ws.auto_filter.ref = ws.dimensions
    wb.save(path)
    print(f"\n✅  Saved {len(leads)} leads → {path}")


# ─────────────────────────────────────────────────────────────
# MAIN
# ─────────────────────────────────────────────────────────────

def main():
    session = requests.Session()
    session.headers.update(HEADERS)

    all_leads = []

    for term, industry, source, pages in SEARCHES:
        print(f"[{source.upper()}] {industry} | '{term.replace('+', ' ').replace('-', ' ')}' ...", flush=True)
        if source == "manta":
            batch = scrape_manta(session, term, industry, pages)
        else:
            batch = scrape_yp(session, term, industry, pages)
        print(f"  → {len(batch)} found (running total: {len(all_leads) + len(batch)})")
        all_leads.extend(batch)
        if len(all_leads) >= TARGET_TOTAL * 2:
            print("  Buffer full — moving to email step")
            break

    all_leads = dedupe(all_leads)
    all_leads = all_leads[:TARGET_TOTAL]
    print(f"\n📋 Deduped: {len(all_leads)} unique companies")

    # ── Email lookup ──────────────────────────────────────────
    print(f"\n📧 Finding emails (may take 10–20 min for 1000 rows)...")
    for i, lead in enumerate(all_leads):
        if i > 0 and i % 100 == 0:
            found = sum(1 for l in all_leads[:i] if l["email"])
            print(f"  {i}/{len(all_leads)} processed | {found} emails found so far")
        if not lead["email"] and lead["domain"]:
            lead["email"] = find_email(session, lead["domain"])

    found_total = sum(1 for l in all_leads if l["email"])
    print(f"  Final: {found_total}/{len(all_leads)} emails found")

    export_excel(all_leads)


if __name__ == "__main__":
    main()
