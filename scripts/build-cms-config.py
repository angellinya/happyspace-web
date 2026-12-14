"""
Generates public/admin/config.yml for Sveltia CMS (Decap-compatible).
Each page exists as an independent Turkish and English entry, so the founders
can edit either language without touching the other.

Run:  python3 scripts/build-cms-config.py
"""
import json, pathlib

def S(name, label, **kw):  return {"name": name, "label": label, "widget": "string", **kw}
def T(name, label, **kw):  return {"name": name, "label": label, "widget": "text", **kw}
def I(name, label, **kw):  return {"name": name, "label": label, "widget": "image", **kw}
def O(name, label, fields, **kw): return {"name": name, "label": label, "widget": "object", "fields": fields, **kw}
def L(name, label, fields, **kw): return {"name": name, "label": label, "widget": "list", "fields": fields, **kw}
def LS(name, label, **kw): return {"name": name, "label": label, "widget": "list", "field": {"name": "item", "label": "Item", "widget": "string"}, **kw}
def SEL(name, label, options, **kw): return {"name": name, "label": label, "widget": "select", "options": options, **kw}

HINT = "Line breaks are kept."
meta = O("meta", "SEO", [S("title", "Page title"), T("description", "Meta description")], collapsed=True)
img_pair = [I("image", "Image"), S("imageAlt", "Image description (alt text)")]
langs = {"name": "languages", "label": "Delivered in", "widget": "select", "multiple": True, "options": [{"label": "Türkçe", "value": "tr"}, {"label": "English", "value": "en"}]}
fmt = SEL("format", "Format", [{"label": "Online", "value": "online"}, {"label": "In person / Yüz yüze", "value": "inperson"}, {"label": "Online & in person", "value": "hybrid"}], required=False)
steps = lambda name="steps", label="Steps": L(name, label, [S("title", "Title"), T("body", "Text")])

pages = {
  "home": ("Home / Ana sayfa", [
    meta,
    O("hero", "Hero", [S("eyebrow", "Eyebrow"), T("title", "Headline", hint=HINT), T("lead", "Lead"), S("primaryCta", "Button"), *img_pair]),
    O("philosophy", "01 Philosophy", [S("label", "Label"), T("statement", "Statement", hint=HINT), T("body", "Body (blank line = new paragraph)"),
        L("pillars", "Pillars", [S("title", "Title"), T("body", "Text")]), S("link", "Link"), *img_pair, S("caption", "Caption")]),
    O("experiences", "02 Experiences", [S("label", "Label"), T("title", "Headline", hint=HINT), T("lead", "Lead"), S("link", "Button")]),
    O("club", "03 Club", [S("label", "Label"), S("badge", "Badge"), T("title", "Headline", hint=HINT), T("body", "Body"), T("quote", "Quote"), S("primaryCta", "Button"), *img_pair]),
    O("founders", "04 Founders", [S("label", "Label"), T("title", "Headline", hint=HINT), T("body", "Body"), T("quote", "Quote"), S("link", "Link")]),
    O("upcoming", "05 Upcoming", [S("label", "Label"), T("title", "Headline", hint=HINT)]),
    O("newsletter", "06 Newsletter", [S("label", "Label"), T("title", "Headline", hint=HINT, required=False), T("body", "Body"), S("instagram", "Instagram link text")]),
  ]),
  "about": ("About / Hakkımızda", [
    meta,
    O("hero", "Hero", [S("label", "Label"), T("title", "Headline", hint=HINT), T("lead", "Lead")]),
    O("story", "Story", [S("label", "Label"), T("statement", "Statement", hint=HINT), T("body", "Body")]),
    O("founders", "Founders", [S("label", "Label"), T("title", "Headline", hint=HINT), T("lead", "Shared approach", required=False), L("people", "People", [
        S("key", "Anchor id"), S("name", "Name"), S("role", "Role"), *img_pair, LS("credentials", "Credentials", hint="Write the qualification, then \" — \" and the institution, e.g. Uygulamalı Nörobilim Yüksek Lisansı (MSc) — King's College London. The institution shows on its own line.")])]),
    O("approach", "Closing", [S("label", "Label"), T("quote", "Quote", hint=HINT), S("cta", "Button")]),
  ]),
  "experiences": ("Experiences / Deneyimler", [
    meta,
    O("hero", "Hero", [S("label", "Label"), S("caption", "Line under the name on the photo", required=False), T("title", "Headline", hint=HINT), T("lead", "Lead"), *img_pair]),
    L("items", "Experiences", [S("key", "Anchor id (sessions, workshops…)"), S("title", "Title", hint=HINT), S("kicker", "Kicker"), T("summary", "Summary"), T("body", "Body"),
        fmt, langs, S("detail", "Detail line", required=False),
        SEL("cta", "Button action", [{"label": "Book on Calendly", "value": "book"}, {"label": "See events", "value": "events"}, {"label": "Contact form", "value": "contact"}]),
        I("image", "Image", required=False), S("imagePosition", "Image focus (e.g. 58% center)", required=False), S("imageAlt", "Image description", required=False)]),
    O("corporate", "Organisations band", [S("label", "Label"), T("title", "Headline", hint=HINT), T("body", "Body"), S("link", "Link")]),
  ]),
  "club": ("HappySpace Club", [
    meta,
    O("hero", "Hero", [S("label", "Label"), S("badge", "Badge"), T("title", "Headline", hint=HINT), T("lead", "Lead"), S("cta", "Button"), *img_pair, I("image2", "Second image", required=False), S("image2Alt", "Second image description", required=False)]),
    O("moments", "Community gallery", [S("label", "Label"), T("title", "Headline", hint=HINT), T("lead", "Lead"), L("items", "Photos", [I("image", "Image"), S("imageAlt", "Image description"), S("caption", "Caption")])]),
    O("offerings", "Membership", [S("label", "Label"), T("title", "Headline", hint=HINT), T("lead", "Lead"), L("items", "Offerings", [S("rhythm", "Rhythm"), S("title", "Title"), T("body", "Text")])]),
    O("whoFor", "Who it is for", [S("label", "Label"), T("title", "Headline", hint=HINT), LS("items", "Statements"), *img_pair]),
    O("application", "Invitation", [S("label", "Label"), T("title", "Headline", hint=HINT), T("lead", "Lead")]),
    O("form", "Waiting list form", [S("interestsLabel", "Interests label"), LS("interests", "Interests"),
        S("motivationLabel", "Motivation label"), S("heardLabel", "Heard-from label"), S("submit", "Submit button")]),
  ]),
  "corporate": ("Organisations / Kurumsal", [
    meta,
    O("hero", "Hero", [S("label", "Label"), T("title", "Headline", hint=HINT), T("lead", "Lead"), *img_pair]),
    O("offerings", "Offerings", [S("label", "Label"), L("items", "Items", [S("title", "Title"), T("body", "Text")])]),
    O("process", "Process", [S("label", "Label"), T("title", "Headline", hint=HINT), steps()]),
    O("form", "Enquiry form", [S("label", "Label"), T("title", "Headline", hint=HINT), T("lead", "Lead"), LS("teamSizes", "Team size options")]),
  ]),
  "contact": ("Contact / İletişim", [
    meta,
    O("hero", "Hero", [S("label", "Label"), T("title", "Headline", hint=HINT), T("lead", "Lead"), *img_pair]),
    L("topics", "Form topics", [S("value", "Value (do not translate)"), S("label", "Label")]),
    O("aside", "Sidebar", [T("booking", "Booking note")]),
  ]),
  "events": ("Events index / Etkinlikler", [meta, O("hero", "Hero", [S("label", "Label"), T("title", "Headline", hint=HINT), T("lead", "Lead")])]),
}

LANGS = [("tr", "Türkçe"), ("en", "English")]

event_fields = [
  S("title", "Title"), T("summary", "Summary"),
  SEL("type", "Type", [{"label": "Workshop / Atölye", "value": "workshop"}, {"label": "Talk / Söyleşi", "value": "talk"}, {"label": "Programme / Program", "value": "programme"}, {"label": "Retreat", "value": "retreat"}, {"label": "Mini workshop / Mini atölye", "value": "gathering"}]),
  {"name": "start", "label": "Starts (Istanbul time)", "widget": "datetime", "format": "YYYY-MM-DDTHH:mm", "picker_utc": False},
  {"name": "end", "label": "Ends (Istanbul time)", "widget": "datetime", "format": "YYYY-MM-DDTHH:mm", "picker_utc": False, "required": False},
  S("schedule", "Schedule (for multi-week)", required=False),
  fmt, S("location", "Location", required=False), langs,
  S("price", "Price", required=False), S("capacity", "Places", required=False), S("host", "Hosted by"),
  S("translationKey", "Translation key", hint="Use the same key on the Turkish and English versions to link them."),
  I("image", "Image", required=False), S("imageAlt", "Image description", required=False),
  S("registerUrl", "External registration link (optional)", required=False),
  {"name": "draft", "label": "Draft (hidden)", "widget": "boolean", "default": False, "required": False},
  {"name": "body", "label": "Description", "widget": "markdown"},
]

collections = []
for code, name in LANGS:
    collections.append({"name": f"events_{code}", "label": f"Events — {name}", "label_singular": "Event", "folder": f"src/content/events/{code}", "create": True, "slug": "{{slug}}", "extension": "md", "format": "frontmatter", "summary": "{{title}} — {{start}}", "sortable_fields": ["start", "title"], "fields": event_fields})
for code, name in LANGS:
    collections.append({"name": f"pages_{code}", "label": f"Pages — {name}", "files": [
        {"name": key, "label": label, "file": f"src/content/pages/{code}/{key}.yml", "format": "yaml", "fields": fields} for key, (label, fields) in pages.items()]})
for code, name in LANGS:
    collections.append({"name": f"legal_{code}", "label": f"Legal — {name}", "files": [{"name": "privacy", "label": "Privacy / KVKK", "file": f"src/content/legal/{code}/privacy.md", "format": "frontmatter", "fields": [
        S("title", "Title"), T("description", "Description"), {"name": "updated", "label": "Last updated", "widget": "datetime", "time_format": False, "format": "YYYY-MM-DD"}, {"name": "body", "label": "Text", "widget": "markdown"}]}]})
collections.append({"name": "settings", "label": "Site settings", "files": [{"name": "site", "label": "Contact & links", "file": "src/content/settings/site.yml", "format": "yaml", "fields": [
    S("email", "Email"), S("calendly", "Calendly URL"), S("instagram", "Instagram URL"), S("linkedin", "LinkedIn URL"),
    O("hours", "Hours", [S("tueFri", "Tuesday – Friday"), S("sat", "Saturday")]),
    S("gtm", "Google Tag Manager ID", required=False, hint="GTM-XXXXXXX. Loads only after a visitor accepts the cookie banner.")]}]})

config = {
  "backend": {"name": "github", "repo": "angellinya/happyspace-web", "branch": "main"},
  "local_backend": True,
  "publish_mode": "simple",
  "media_folder": "src/assets/uploads",
  "public_folder": "uploads",
  "site_url": "https://happyspacewellbeing.com",
  "locale": "tr",
  "collections": collections,
}
header = "# GENERATED by scripts/build-cms-config.py — edit that file, then re-run it.\n# Set backend.repo to the GitHub repository before deploying.\n"
# JSON is valid YAML; it keeps the generator dependency-free.
pathlib.Path("public/admin/config.yml").write_text(header + json.dumps(config, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print("wrote public/admin/config.yml with", len(collections), "collections")
