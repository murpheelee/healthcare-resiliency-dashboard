# Healthcare Cyber Resiliency Dashboard

> Project status tracker. Last updated: 2026-05-09

---

## Why This Project

**Interview relevance:** Lifepoint Health — Architect Cyber Engineer (round 3 upcoming)
**Role alignment:**
- Cyber resiliency engineering ✓
- AI-enabled SOC workflows ✓
- Exposure management ✓
- Threat intelligence → operational response ✓

**Portfolio:** ryanmurphy.sh

---

## What It Does

A live dashboard that ingest healthcare-specific cyber threats and produces a **Resiliency Posture Score** with actionable recommendations.

### Core Features

1. **CVE Tracker** — Healthcare-specific CVEs mapped to:
   - EHR systems (Epic, Cerner, Meditech)
   - Medical devices (FDA recall database)
   - Hospital infrastructure (HL7/DICOM, PACS)

2. **Threat Actor Monitor** — Track active actors targeting healthcare:
   - ALPHV/BlackCat, Scattered Spider, LockBit, Hive
   - MITRE ATT&CK healthcare profile
   - Recent incidents + TTPs

3. **HIPAA Exposure View** — Flag external exposures that could affect PHI:
   - Open RDP/SMB/SQL ports on hospital-facing IPs
   - Exposed AWS S3 buckets with "medical" or "patient" in name
   - SSL certificate issues on clinical domains

4. **AI Alert Triage Simulator** — Paste an alert or log snippet → AI rates severity + recommends action

5. **Resiliency Score** — Weighted score (0-100) across:
   - CVE patching cadence
   - External exposure surface
   - Threat actor relevance
   - MITRE ATT&CK coverage

### Data Sources

- CISA KEV Catalog (https://www.cisa.gov/known-exploited-vulnerabilities-catalog)
- NVD / CVE API
- MITRE ATT&CK (https://attack.mitre.org/)
- FDA Medical Device Recalls
- Shodan API (optional, free tier)
- WHOAP (Healthcare-specific threat intel if available)

---

## Stack

| Layer | Choice | Notes |
|-------|--------|-------|
| Frontend | React + Vite | Matches portfolio style |
| Backend | Python/FastAPI | Easy CVE/API integration |
| Database | SQLite | Simple, portable |
| AI Triage | MiniMax API | Available in Hermes |
| Charts | Recharts or Chart.js | Clean dashboard look |
| Hosting | Vercel | Free tier works |

---

## Milestones

- [x] **M1:** Project scaffold + basic CVE feed display (MVP) ✅
- [x] **M2:** Threat actor tracker with MITRE ATT&CK mapping ✅
- [ ] **M3:** HIPAA exposure view (Shodan integration)
- [ ] **M4:** AI alert triage simulator
- [ ] **M5:** Resiliency scoring engine
- [ ] **M6:** Deploy to Vercel + domain on ryanmurphy.sh

---

## Open Questions

- [ ] Which data sources require API keys?
- [ ] Should this be a single-page app or multi-page?
- [ ] Real-time updates (polling) or manual refresh?
- [ ] Auth / multi-user? (Probably not for MVP)

---

## Code Location

`/mnt/c/Users/sammael/Desktop/gitlab/projects/healthcare-resiliency-dashboard/`

---

*Edit this file directly or tell Hermes to update it.*
