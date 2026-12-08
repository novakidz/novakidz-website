# NovaKidz — privacy and child-safety regulatory pre-review

**Prepared:** 9 December 2026  
**Markets:** Indonesia and Sri Lanka  
**Status:** Preliminary product/regulatory issue map for qualified local counsel. Not legal advice, a compliance opinion or launch clearance.

## 1. Executive findings

### Critical Indonesia product-scope question: current age band begins below the regulatory minimum

The current NovaKidz product is explicitly designed for ages 2–5 and exposes a 2–3 age band. The official Indonesian implementing regulation, Permenkomdigi No. 9/2026, states that the minimum age for children using covered electronic products, services and features is three years; it specifies age groupings beginning at 3–5 and states providers must not target products, services or features to children below three.

This creates a material market-entry question for the current 2–5 product proposition. Do not assume the existing 2–3 selector can remain available in Indonesia. Indonesian-qualified counsel must advise whether the Indonesia product must:
- exclude under-three users and remove/rework the 2–3 age band for Indonesia;
- use a distinct market-specific experience and age assurance approach; or
- delay Indonesia availability until product classification and required controls are resolved.

The present age selector is temporary client-side UI state and its own copy says it is not identity verification. It is not a mechanism for verifying user age. The regulation requires a mechanism for verifying child users. Counsel and product/security specialists must determine a lawful, proportionate implementation that does not collect excessive identity data.

Sources: Permenkomdigi No. 9/2026 official JDIH record and text; see especially the age-range provisions and user-verification provisions. The official record marks the regulation as in force and dated 6 March 2026.

## 2. Indonesia — PP No. 17/2025 and implementing instruments

### Verified official sources

- PP No. 17/2025 is listed as in force by the Ministry of Communication and Digital Affairs JDIH.
- Permenkomdigi No. 9/2026 is listed as in force, dated 6 March 2026.
- Ministerial Decision No. 142/2026 sets technical indicators and self-assessment/verification guidance.
- Ministerial Decision No. 219/2026 is an amendment to Decision No. 142/2026 and is also listed as in force. Counsel should review the amended/current consolidated guidance, not rely on Decision 142 alone.

### Main obligations to assess for NovaKidz

PP 17/2025 applies to electronic products, services and features specifically designed for children or likely to be used/accessed by children. Its indicators include published terms and policies, actual regular child use, child-directed advertising/design and substantial similarity to child-used products.

The framework requires providers to assess product/service/feature risks, including:
- contact with unknown people;
- exposure to harmful or age-inappropriate content;
- child consumer exploitation;
- risks to children's personal data;
- addiction or excessive/intense use;
- psychological health; and
- physiological health.

The provider must conduct a self-assessment, report results to the Minister and undergo verification as prescribed. PP 17/2025 also establishes child-protection duties including parental/guardian consent, a personal-data protection impact assessment, high-privacy-by-default design and clear information. Counsel must map the exact obligations, implementation sequence and filing/verification steps for the operator and each feature.

### Product-specific observations

Positive design controls visible in source:
- no child accounts or persistent child progress in the inspected Stage 8 app;
- no direct messaging or public child profiles;
- no public child rankings, scores, streaks or pressure-to-continue mechanics;
- activity choices are temporary component state;
- the parent/admin pages explicitly say they are prototypes and lack authentication/administrative capabilities.

Open issues:
- product targets ages 2–5, including under-three users (critical question above);
- age selector is not age verification or parental consent;
- static homepage contains social links, a YouTube video gallery, a dynamic latest-video feed and external video embeds. Their suitability, distribution, recommendation/engagement effects, data disclosures and commercial context must be included in risk assessment;
- the root homepage loads Google Fonts externally and connects to YouTube services;
- current technical review does not establish PSE registration status, entity/operator classification, required filings, consent compliance, risk profile or legal suitability.

## 3. Sri Lanka — PDPA No. 9/2022 as amended

### Verified commencement position

- The PDPA defines a child as a natural person below 16 years.
- The Personal Data Protection (Amendment) Act No. 22 of 2025 revised the commencement mechanism.
- Gazette Extraordinary No. 2498/16 dated 22 July 2026 appoints 1 January 2027 for section 2, section 3, Part I (Processing of Personal Data) and Part III (Controllers and Processors) to commence.
- The DPA's status page, updated 16 November 2026, states that Part V and Parts VI, VIII, IX and X are already in operation; Parts II, IV and VII had no commencement dates appointed as at that update. Re-check for any later Gazette before launch.

This is phased commencement, not commencement of the entire Act. Counsel must map which provisions apply on the actual release date and distinguish current law from provisions scheduled for 1 January 2027.

### Product-specific review required

Counsel should assess:
- whether NovaKidz and each processing activity fall within territorial scope and controller/processor definitions;
- lawful basis and transparency for all personal data processed directly or indirectly;
- child-related consent and any special-category-data requirements;
- hosting, CDN, security logs, IP/device metadata, YouTube/Google requests and cross-border flows;
- processor contracts, retention/deletion, incident response and any DPIA obligations;
- which statutory rights, duties, remedies and enforcement provisions are in force on launch date.

The lack of child accounts does not itself prove that the website processes no personal data. Network requests and operational logs may process IP addresses or device/request metadata.

## 4. Evidence still needed from NovaKidz

Before counsel can issue a useful opinion, assemble:
1. Legal operator identity, place of establishment and contracting entity.
2. Exact launch domains, hosting/CDN provider, account owner and operational access model.
3. Country availability and distribution/marketing plan.
4. Age bands and intended/likely child users by market.
5. Full data map covering website, CDN, server logs, Google Fonts, YouTube, embeds, social links and any future analytics.
6. Retention, deletion, access and incident-response practices.
7. Consent/age-assurance design, including what happens when a user refuses or cannot be verified.
8. Current UI screenshots and exact release commit.
9. Product/feature inventory, including static homepage and Stage 8 learning experience as separate surfaces.

## 5. Required counsel questions

### Indonesia counsel
- Does PP 17/2025 and Permenkomdigi 9/2026 apply to the static homepage, Learning Room, video gallery and each child-facing feature?
- Does the under-three age band make the current product configuration impermissible for Indonesia, and what exact product/market separation is required?
- What minimum age/range disclosure and age-verification mechanism are required?
- What parent/guardian consent and withdrawal flow is required?
- What product/feature self-assessment, risk profile, reporting and Ministerial verification steps are required, and by when?
- What child-focused DPIA, high-privacy defaults, PSE registration, hosting and cross-border controls are required?
- How does current Decision 219/2026 amend the Decision 142/2026 indicators and technical assessment procedure?

### Sri Lanka counsel
- Which PDPA provisions are in force on the intended launch date, and what changes on 1 January 2027?
- What obligations apply to a child-directed site serving children below 16?
- What lawful basis, consent, transparency, controller/processor and DPIA duties apply to the actual data flows?
- What transfer, processor, breach and retention obligations apply?
- Does the planned operator/hosting arrangement create territorial or registration obligations?

## 6. Disposition

- **Indonesia:** legal go/no-go pending. The product's current 2–3 age band is a critical scope issue against the official 3+ minimum-age framework; do not launch the existing configuration in Indonesia without counsel's written resolution.
- **Sri Lanka:** legal go/no-go pending. Re-check Gazette commencement status immediately before launch and obtain a written date-specific opinion.
- **Technical privacy scan:** preliminary only; not a full network, CDN, hosting-log or dependency assessment.
- **Consent and age assurance:** not implemented in the current prototype.
- **Global rollout:** requires a separate country-by-country review.

## Official sources

- Indonesia PP No. 17/2025: https://jdih.komdigi.go.id/produk_hukum/view/id/965/t/peraturan%2Bpemerintah%2Bnomor%2B17%2Btahun%2B2025
- Indonesia Permenkomdigi No. 9/2026: https://jdih.komdigi.go.id/index.php/produk_hukum/view/id/1007/t/peraturan%2Bmenteri%2Bkomunikasi%2Bdan%2Bdigital%2Bnomor%2B9%2Btahun%2B2026
- Indonesia Ministerial Decision No. 142/2026: https://jdih.komdigi.go.id/index.php/produk_hukum/unduh/id/1009/t/keputusan%2Bmenteri%2Bkomunikasi%2Bdan%2Bdigital%2Bnomor%2B142%2Btahun%2B2026
- Indonesia Ministerial Decision No. 219/2026: https://jdih.komdigi.go.id/produk_hukum/view/id/1011/t/keputusan%2Bmenteri%2Bkomunikasi%2Bdan%2Bdigital%2Bnomor%2B219%2Btahun%2B2026
- Sri Lanka PDPA No. 9/2022: https://documents.gov.lk/view/acts/2022/3/09-2022_E.pdf
- Sri Lanka Amendment Act No. 22/2025: https://www.dpa.gov.lk/acts/22-2025_E_251104_201549%20%281%29.pdf
- Sri Lanka Gazette No. 2498/16: https://documents.gov.lk/api/content-file-proxy?file=%2Fextra-gazette-content%2F2498-16_E_1785745588.pdf
- Sri Lanka DPA implementation status: https://www.dpa.gov.lk/Background
