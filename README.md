# Sahayak AI — Citizen Public Service Helper

**Sahayak AI** is a bilingual (**English / हिन्दी**) static web application designed for **Gemini for Bharat (Governance)** to help citizens discover eligible government scholarships and public welfare schemes in simple everyday language without sharing sensitive personal IDs.

## Live Static Files
- `index.html` — Main web application (3-step citizen helper, voice & chat assistant, 30-second awareness jingle, governance pillars, and One-Page Idea Sheet)
- `styles.css` — Responsive styling and print-ready layout
- `app.js` — Client-side scheme matching, bilingual UI switching, privacy guard, and Web Speech support
- `.nojekyll` — Enables direct static hosting on GitHub Pages

## How It Works in 3 Steps
1. **Ask & Check**: Users share basic non-sensitive profile ranges (service area, education stage, annual family income bracket, category, and state) in English or Hindi.
2. **Instant Scheme Match**: Matches official schemes (such as National Scholarship Portal / NSP, Pragati & Sukanya Samriddhi, PM-USHA / Vidya Lakshmi, RTE 25% Quota, Ayushman Bharat PM-JAY, and PDS / Ujjwala / PMAY) with an interactive document checklist.
3. **Error-Free Guided Filing**: Explains the 4 official application stages (OTR reference, NSP OTR + UIDAI AadhaarFaceRD FaceAuth, DigiLocker upload, and NPCI Aadhaar-Bank seeding + L1/L2 verification) before redirecting strictly to verified `.gov.in` portals.

## Privacy, Testing & Risk Control
- **Data Safety**: Zero-storage browser session; never asks for Aadhaar numbers, OTPs, or bank passwords; redirects only to verified `.gov.in` portals.
- **Testing Plan**: Designed for pilot testing with 50 first-time school and college applicants across urban and rural college helpdesks.
- **Key Risk**: Outdated scheme rules or deadlines if official portal circulars are not synced regularly.

## Publishing on GitHub Pages
1. Open the repository **Settings → Pages** on GitHub.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
3. Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
4. GitHub Pages will publish the site at `https://harshvariyani.github.io/ShayakAI/`.
