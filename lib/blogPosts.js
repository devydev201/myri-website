// Blog posts data. To add a new post, add a new object to this array.
// `body` is an array of blocks; each block is { type, text } or { type, items }.
// Supported types: "p" (paragraph), "h2" (section heading), "ul" (bullet list), "quote".
// Optional `faqs`: array of { q, a } shown as a "Frequently asked questions" section
// and emitted as FAQPage structured data.

export const BLOG_POSTS = [
  {
    slug: "hiring-a-chiropractic-biller-questions-answered",
    title: "Hiring a Chiropractic Biller? 10 Questions Practices Ask, Answered",
    excerpt:
      "Straight answers to the questions chiropractors search most when they're looking for a new biller: cost, in-house vs outsourced, software, HIPAA, contracts, switching and credentialing.",
    date: "2026-12-29",
    readTime: "8 min read",
    metaTitle: "Hiring a Chiropractic Biller: 10 Questions, Answered",
    metaDescription:
      "What a chiropractic billing service costs, whether to hire in-house, keeping your EHR, HIPAA, contracts, switching and credentialing: 10 questions answered.",
    body: [
      {
        type: "p",
        text: "When a chiropractic practice starts looking for a new biller, the same questions come up every time. Here are short, direct answers to the ten we hear most, with links to our deeper guides where you want more detail.",
      },
      {
        type: "h2",
        text: "1. How much does a chiropractic billing service cost?",
      },
      {
        type: "p",
        text: "Most billing services charge a percentage of what they collect, usually 4% to 10%, and most practices pay somewhere between 5% and 7%. Per-claim pricing typically runs $3 to $12 a claim, with smaller offices usually paying $4 to $7. Some services also charge a setup fee or a monthly minimum. MYRI's pricing is typically 4–6% of collections, a flat fee per claim, or a custom plan.",
      },
      {
        type: "plink",
        text: "See how our pricing works on the",
        href: "/pricing",
        linkText: "MYRI pricing page",
        after: ".",
      },
      {
        type: "h2",
        text: "2. Is the percentage based on charges or collections?",
      },
      {
        type: "p",
        text: "Always ask, because it changes the real cost. A percentage of net collections means you pay only on money actually received. A percentage of gross charges can cost far more, since chiropractic charges are often much higher than what payers allow. Also ask whether copays, cash visits and patient balances count toward the fee, and whether there's a minimum that applies in slow months.",
      },
      {
        type: "h2",
        text: "3. Is it cheaper to hire an in-house biller or outsource?",
      },
      {
        type: "p",
        text: "For most solo and small practices, outsourcing costs less. An in-house biller is paid whether claims are many or few, and the true cost includes payroll taxes, benefits, software, clearinghouse fees, training and coverage when that person is sick or leaves. One 2026 analysis found a salaried biller only beats a 5% fee once a practice collects about $80,000 a month.",
      },
      {
        type: "plink",
        text: "For the full comparison, read",
        href: "/blog/should-you-outsource-chiropractic-billing",
        linkText: "Should You Outsource Your Chiropractic Billing? An Honest Guide",
        after: ".",
      },
      {
        type: "h2",
        text: "4. What does a chiropractic billing company actually do?",
      },
      {
        type: "p",
        text: "A full-service billing company handles the insurance side of your revenue cycle: claim creation and submission, payment and remittance posting, denial follow-up and appeals, unpaid claim (A/R) follow-up, and patient balances after insurance pays. Many also offer eligibility support, credentialing and Medicare compliance checks. Your office usually keeps scheduling, charting and front-desk collections.",
      },
      {
        type: "plink",
        text: "See everything we handle on our",
        href: "/services",
        linkText: "services page",
        after: ".",
      },
      {
        type: "h2",
        text: "5. Do I need a biller who specializes in chiropractic?",
      },
      {
        type: "p",
        text: "It helps a lot. Chiropractic billing has rules general billers often miss: matching 98940–98942 to the regions documented, the AT modifier and ABNs for Medicare, GP modifiers on therapy codes, visit limits, and auto-injury rules like Florida PIP. Ask any company what share of its clients are chiropractic practices and which chiropractic errors it sees most.",
      },
      {
        type: "h2",
        text: "6. Can I keep my current software?",
      },
      {
        type: "p",
        text: "With most billing companies, yes. A good billing partner works inside the system you already use, such as ChiroTouch, Jane App, ECLIPSE or Genesis, so you keep your notes, schedule and reports where they are. Ask for a separate user login for the biller instead of sharing yours, so you can see their work and remove access at any time.",
      },
      {
        type: "plink",
        text: "Learn more in",
        href: "/blog/chiropractic-billing-with-your-existing-ehr",
        linkText: "Keep Your EHR: How Outsourced Chiropractic Billing Works Inside Your Current Software",
        after: ".",
      },
      {
        type: "h2",
        text: "7. Is it HIPAA compliant to use a remote billing company?",
      },
      {
        type: "p",
        text: "Yes, when the company acts as your business associate. Before it touches patient information, you should have a signed Business Associate Agreement (BAA), and the company should use secure, encrypted access and limit who can see your data. A remote company can be just as secure as an in-office biller. MYRI signs a BAA with every practice.",
      },
      {
        type: "h2",
        text: "8. How long does it take to switch billers, and what happens to my old claims?",
      },
      {
        type: "p",
        text: "Most handoffs take a few weeks. The new biller needs system access, payer and clearinghouse details, and a starting A/R report. Agree on a cutoff date in writing and decide who works claims already submitted before it, so every open claim has one owner. Don't end your current contract until the new biller has access and the aging report is saved.",
      },
      {
        type: "h2",
        text: "9. Will I be locked into a long contract?",
      },
      {
        type: "p",
        text: "It depends on the company. Some require one-year terms or charge early termination fees, and notice periods of 30 to 90 days are common. Before you sign, read the termination section and ask what happens to your data and open claims when you leave. MYRI works on month-to-month agreements.",
      },
      {
        type: "h2",
        text: "10. Can a billing company handle credentialing too?",
      },
      {
        type: "p",
        text: "Many can, and it's worth asking up front, since a new associate can't bill insurance until each payer has credentialed and enrolled them. Approval commonly takes several months per payer, so applications should go out as soon as a provider is hired. Ask whether credentialing is included in the fee or billed separately.",
      },
      {
        type: "plink",
        text: "See how we handle",
        href: "/chiropractic-credentialing",
        linkText: "chiropractic credentialing and payer enrollment",
        after: ".",
      },
      {
        type: "h2",
        text: "Ready to compare?",
      },
      {
        type: "plink",
        text: "For the full list of questions, pricing traps and red flags, use our",
        href: "/blog/how-to-choose-a-chiropractic-billing-company",
        linkText: "chiropractic billing company buyer's checklist",
        after: ". Or call MYRI at (321) 414-1896 for a free 30-day billing review of your practice.",
      },
    ],
    faqs: [
      {
        q: "How much does a chiropractic billing service cost?",
        a: "Most billing services charge 4% to 10% of collections, and most practices pay 5% to 7%. Per-claim pricing usually runs $3 to $12 a claim. MYRI's pricing is typically 4–6% of collections, a flat fee per claim, or a custom plan.",
      },
      {
        q: "Is it cheaper to hire an in-house chiropractic biller or outsource?",
        a: "For most solo and small practices, outsourcing costs less, because an in-house biller's true cost includes payroll taxes, benefits, software and coverage when they're out. One 2026 analysis found a salaried biller only beats a 5% fee once collections reach about $80,000 a month.",
      },
      {
        q: "Can I keep ChiroTouch or Jane App if I outsource billing?",
        a: "Yes, with most billing companies. A good billing partner works inside your existing software using its own user login, so you keep your records and can remove access at any time.",
      },
      {
        q: "Is outsourced chiropractic billing HIPAA compliant?",
        a: "Yes, when the billing company signs a Business Associate Agreement before accessing patient information and uses secure, limited access to your systems.",
      },
      {
        q: "How long does it take to switch chiropractic billing companies?",
        a: "Most handoffs take a few weeks. Set a cutoff date in writing, save an aging report, and agree on who works claims submitted before the switch.",
      },
    ],
  },
  {
    "slug": "medicare-chiropractic-claim-denials",
    "title": "Why Are My Chiropractic Medicare Claims Being Denied?",
    "excerpt": "Trace a single unpaid service from the remittance to the visit note, then choose the right correction or review path for Original Medicare.",
    "date": "2026-12-27",
    "readTime": "3 min read",
    "metaTitle": "Medicare Chiropractic Claim Denials: What to Check | MYRI",
    "metaDescription": "Read remittance codes, check documentation for active treatment and choose next steps for unpaid Original Medicare chiropractic claims.",
    "body": [
      {
        "type": "p",
        "text": "Two visits can carry the same spinal manipulation code and receive different payment decisions. Start with the unpaid date of service. What did Medicare say about that line, and what did the clinician document on that day?"
      },
      {
        "type": "p",
        "text": "This guide covers Original Medicare fee-for-service claims. For Medicare Advantage, use the plan’s notice, deadlines and provider instructions."
      },
      {
        "type": "h2",
        "text": "Find the decision before choosing a response"
      },
      {
        "type": "p",
        "text": "Match the payer claim number, date of service and procedure on the remittance to the original submission. If the only response is a clearinghouse rejection, check whether Medicare received the claim before sending anything again."
      },
      {
        "type": "p",
        "text": "For a processed claim, read the adjustment group code alongside the claim adjustment reason code and any remark codes. The group helps identify financial responsibility, the reason explains the adjustment and the remarks may specify missing information. A zero payment alone does not establish that the patient owes the balance."
      },
      {
        "type": "plink",
        "text": "See the CMS guide to",
        "linkText": "payment and remittance advice",
        "href": "https://www.cms.gov/medicare/coding-billing/electronic-billing/health-care-payment-remittance-advice",
        "after": "."
      },
      {
        "type": "h2",
        "text": "Check what changed between visits"
      },
      {
        "type": "p",
        "text": "Suppose the initial evaluation documents difficulty standing long enough to prepare a meal. A later note repeats the original complaint but says little about progress. Ask the treating clinician what the existing record shows about the patient’s response to treatment, functional goals and continuing need for care. Review the actual visit record before deciding whether a challenge has support."
      },
      {
        "type": "p",
        "text": "Check whether the record supports the diagnosis, spinal regions treated and service reported. For Original Medicare, the AT modifier identifies active or corrective treatment of spinal subluxation. It does not establish medical necessity by itself. Do not add it for maintenance care or simply because a claim was denied."
      },
      {
        "type": "plink",
        "text": "Review the CMS",
        "linkText": "Medicare Documentation Job Aid for Chiropractic Doctors",
        "href": "https://www.cms.gov/priorities/innovation/data-and-reports/2026/mln1232664-chiropractic-educational-tool-2022-03-508#page=3",
        "after": "."
      },
      {
        "type": "h2",
        "text": "Choose the next step and calendar the deadline"
      },
      {
        "type": "ul",
        "items": [
          "If a claim was returned as unprocessable, follow the return instructions and check for acceptance after correcting the issue.",
          "For a clerical error on a processed claim, check your Medicare Administrative Contractor’s reopening instructions. Verify the original record before changing a field.",
          "If you disagree with an initial determination, identify the specific service and decision you dispute. Gather supporting records and follow the redetermination instructions on the notice."
        ]
      },
      {
        "type": "p",
        "text": "For Original Medicare, the standard first-level redetermination deadline is 120 days from receipt of the initial determination. CMS generally presumes receipt five calendar days after the notice date unless evidence shows otherwise. Do not apply this timeline to every documentation request or payer."
      },
      {
        "type": "plink",
        "text": "Check filing instructions and form CMS-20027 on the",
        "linkText": "CMS redetermination page",
        "href": "https://www.cms.gov/medicare/appeals-grievances/fee-for-service/first-level-appeal-redetermination-medicare-contractor",
        "after": "."
      },
      {
        "type": "h2",
        "text": "Close the loop with the treating clinician"
      },
      {
        "type": "p",
        "text": "Keep the decision, action taken, submission receipt and follow-up date together in the practice system. When a response arrives, reconcile the payment or final adjustment. If several denials share a reason, review an example with the person who can prevent it at the next visit."
      },
      {
        "type": "plink",
        "text": "For help organizing unpaid claims,",
        "linkText": "discuss your billing workflow with MYRI",
        "href": "/contact?from=medicare-chiropractic-claim-denials",
        "after": "."
      }
    ]
  },
  {
    slug: "chiropractic-icd-10-codes",
    title: "Chiropractic ICD-10 Codes: The Most Common Diagnosis Codes and How to Use Them",
    excerpt:
      "The diagnosis codes chiropractors use most, grouped by region, plus the pairing, specificity and 7th-character rules that keep claims from bouncing.",
    date: "2026-12-21",
    readTime: "8 min read",
    metaTitle: "Chiropractic ICD-10 Codes: Common Codes & Coding Rules",
    metaDescription:
      "The most common chiropractic ICD-10 codes by region (M99, M54, sprain and strain) and the rules that prevent denials: pairing, specificity, 7th characters.",
    body: [
      {
        type: "p",
        text: "Your CPT code tells the payer what you did. Your ICD-10 code tells them why. When the diagnosis doesn't support the adjustment (wrong level, outdated code, missing character, or too few regions), the claim is denied even if the care was perfect. Here are the diagnosis codes chiropractic practices use most and the rules that decide whether they get paid.",
      },
      {
        type: "h2",
        text: "How chiropractic diagnosis coding works",
      },
      {
        type: "p",
        text: "Most chiropractic claims carry two kinds of diagnosis: the spinal finding you're treating with the adjustment, and the condition or symptom that makes treatment necessary. How you order them depends on the payer.",
      },
      {
        type: "ul",
        items: [
          "Medicare: the subluxation must be the primary diagnosis, with its level (M99.01 for cervical, M99.03 for lumbar, and so on). The neuromusculoskeletal condition you're treating goes second. Your Medicare contractor's chiropractic policy lists which secondary codes it accepts.",
          "Commercial plans and Medicaid: rules vary by payer. Some want the segmental dysfunction code first, some want the condition first, and some publish their own approved code lists. Check each major payer's chiropractic policy once and build it into your superbill.",
          "Personal injury and Florida PIP: injury codes (sprains and strains) usually lead, often with external cause codes showing how the injury happened.",
        ],
      },
      {
        type: "h2",
        text: "Segmental dysfunction codes (M99.0-)",
      },
      {
        type: "ul",
        items: [
          "M99.00 Segmental and somatic dysfunction, head region",
          "M99.01 Cervical region",
          "M99.02 Thoracic region",
          "M99.03 Lumbar region",
          "M99.04 Sacral region",
          "M99.05 Pelvic region",
          "M99.06 Lower extremity",
          "M99.07 Upper extremity",
          "M99.08 Rib cage",
        ],
      },
      {
        type: "p",
        text: "Medicare pays only for spinal manipulation, so Medicare claims use M99.00 through M99.05. Extremity and rib cage codes support extraspinal manipulation (98943), which Medicare doesn't cover but many commercial plans do.",
      },
      {
        type: "h2",
        text: "Common neck codes",
      },
      {
        type: "ul",
        items: [
          "M54.2 Cervicalgia",
          "M54.12 Radiculopathy, cervical region",
          "M53.0 Cervicocranial syndrome",
          "M53.1 Cervicobrachial syndrome",
          "S13.4XXA Sprain of ligaments of cervical spine, initial encounter",
          "S16.1XXA Strain of muscle, fascia and tendon at neck level, initial encounter",
        ],
      },
      {
        type: "h2",
        text: "Common mid-back codes",
      },
      {
        type: "ul",
        items: [
          "M54.6 Pain in thoracic spine",
          "M54.14 Radiculopathy, thoracic region",
          "S23.3XXA Sprain of ligaments of thoracic spine, initial encounter",
          "S29.012A Strain of muscle and tendon of back wall of thorax, initial encounter",
        ],
      },
      {
        type: "h2",
        text: "Common low back, pelvis and sciatica codes",
      },
      {
        type: "ul",
        items: [
          "M54.50 Low back pain, unspecified",
          "M54.51 Vertebrogenic low back pain",
          "M54.59 Other low back pain",
          "M62.830 Muscle spasm of back",
          "M47.816 Spondylosis without myelopathy or radiculopathy, lumbar region",
          "M54.16 Radiculopathy, lumbar region",
          "M54.17 Radiculopathy, lumbosacral region",
          "M54.31 / M54.32 Sciatica, right side / left side",
          "M54.41 / M54.42 Lumbago with sciatica, right side / left side",
          "M46.1 Sacroiliitis, not elsewhere classified",
          "S33.5XXA Sprain of ligaments of lumbar spine, initial encounter",
          "S33.6XXA Sprain of sacroiliac joint, initial encounter",
          "S39.012A Strain of muscle, fascia and tendon of lower back, initial encounter",
        ],
      },
      {
        type: "h2",
        text: "Common headache codes",
      },
      {
        type: "ul",
        items: [
          "G44.209 Tension-type headache, unspecified, not intractable",
          "G44.309 Post-traumatic headache, unspecified, not intractable",
          "R51.9 Headache, unspecified",
        ],
      },
      {
        type: "p",
        text: "This list is a starting point, not a substitute for the code book. Always confirm a code in the current ICD-10-CM and in the payer's policy before you add it to your templates.",
      },
      {
        type: "h2",
        text: "Six coding rules that prevent denials",
      },
      {
        type: "ul",
        items: [
          "Code to the highest specificity. M54.5 by itself is no longer a valid code; low back pain must be M54.50, M54.51 or M54.59. Disc codes such as M51.36 now need a sixth character too. Old codes saved in EHR templates are one of the most common causes of rejected claims.",
          "Match the regions to the CMT code. 98940 covers 1–2 spinal regions, 98941 covers 3–4, and 98942 covers 5. Each region you bill needs a diagnosis for that region. Billing 98941 with only cervical and lumbar diagnoses invites a downcode or denial.",
          "Use the right 7th character on injury codes. A is for active treatment, D for routine healing or recovery care, and S for sequela. The character follows the phase of care, not whether it's the patient's first visit.",
          "Include laterality. Sciatica and most extremity codes specify right or left. Unspecified-side codes are a red flag when your notes name the side.",
          "Read the Excludes notes. If your notes tie the patient's sciatica to a disc problem, the disc code applies instead of lumbago with sciatica (M54.4-).",
          "Make the notes match the claim. The level and region on the claim should match the level and region in the exam and treatment notes for that visit.",
        ],
      },
      {
        type: "h2",
        text: "Codes change every October 1",
      },
      {
        type: "p",
        text: "ICD-10-CM updates every year on October 1, and the code that's valid depends on the date of service, not the date you submit the claim. The FY 2027 code set took effect October 1, 2026, with 190 new codes, 30 deleted codes and 4 revised codes. Each fall, review your superbill and EHR favorites against the new code set, and remove any code that's been deleted or expanded.",
      },
      {
        type: "plink",
        text: "Diagnosis codes and procedure codes work together. For the procedure side, see",
        href: "/blog/chiropractic-cpt-codes-explained",
        linkText: "Chiropractic CPT Codes Explained: 98940, 98941 & 98942",
        after: ".",
      },
      {
        type: "h2",
        text: "Let us check your codes",
      },
      {
        type: "p",
        text: "MYRI works only with chiropractic practices, so we code chiropractic claims every day for Medicare, commercial plans, Medicaid and personal injury cases. We check that each claim's diagnoses support the regions billed and match your payer's rules before it goes out.",
      },
      {
        type: "plink",
        text: "Not sure your superbill is current?",
        href: "/revenuescan",
        linkText: "Run the free RevenueScan check",
        after: ", or call (321) 414-1896 for a free 30-day billing review.",
      },
    ],
    faqs: [
      {
        q: "What is the ICD-10 code for chiropractic subluxation?",
        a: "Chiropractic subluxation is usually coded with segmental and somatic dysfunction codes M99.00 through M99.08, by region. For example, M99.01 is the cervical region and M99.03 is the lumbar region. Medicare requires the subluxation code, with its level, as the primary diagnosis.",
      },
      {
        q: "Is M54.5 still a valid ICD-10 code?",
        a: "No. M54.5 is no longer billable by itself. Low back pain must be coded as M54.50 (low back pain, unspecified), M54.51 (vertebrogenic low back pain) or M54.59 (other low back pain).",
      },
      {
        q: "How many diagnosis codes do I need for 98941?",
        a: "98941 covers manipulation of 3–4 spinal regions, so the claim needs diagnoses that support at least three regions. The notes for that visit should document the findings and treatment in each region billed.",
      },
      {
        q: "When do new ICD-10 codes take effect?",
        a: "Every October 1. The code you use depends on the date of service. The FY 2027 code set took effect October 1, 2026, and applies to dates of service through September 30, 2027.",
      },
    ],
  },
  {
    slug: "medicare-chiropractic-documentation-improper-payments",
    title: "95% of Medicare Chiropractic Payment Errors Come Down to Documentation",
    excerpt:
      "CMS's newest data: 30.4% of Medicare chiropractic payments were improper, and 95.5% of the errors were documentation problems. Here's what reviewers look for and how to close the gaps before a claim goes out.",
    date: "2026-12-14",
    readTime: "7 min read",
    metaTitle: "Medicare Chiropractic Documentation: Why 95% of Errors Happen",
    metaDescription:
      "In CMS's 2025 data, 95.5% of improper Medicare chiropractic payments were documentation errors. The gaps reviewers find and a pre-claim checklist to fix them.",
    body: [
      {
        type: "p",
        text: "When Medicare takes money back from a chiropractic practice, the reason is almost never the adjustment itself. It's the chart. In CMS's 2025 reporting period, 30.4% of Medicare payments for chiropractic services were improper, a projected $144 million. Insufficient documentation caused 89.5% of those errors, and another 6% had no documentation at all. Together, that's 95.5%. Medical necessity accounted for 3% and incorrect coding for 1.5%.",
      },
      {
        type: "p",
        text: "The rate is improving (it was 33.6% the year before), but chiropractic still has one of the highest improper payment rates in Medicare Part B. The good news is that documentation is the part of the problem a practice controls completely.",
      },
      {
        type: "h2",
        text: "What an \"improper payment\" really means",
      },
      {
        type: "p",
        text: "An improper payment isn't an accusation of fraud. It means a reviewer requested the records for a paid claim and the records didn't prove the claim met Medicare's rules. The care may have been appropriate and helpful. If the note doesn't show it, the payment is recouped, and a pattern of weak notes can lead to more reviews of the same practice.",
      },
      {
        type: "p",
        text: "Medicare covers one chiropractic service: manual manipulation of the spine to correct a subluxation (CPT 98940, 98941 and 98942). Every note has to support that one service, every visit.",
      },
      {
        type: "h2",
        text: "What \"insufficient documentation\" looks like in a chiropractic chart",
      },
      {
        type: "p",
        text: "These are the gaps we see most often when we review chiropractic notes against Medicare's requirements:",
      },
      {
        type: "ul",
        items: [
          "No specific subluxation level. \"Lumbar spine\" isn't enough; the note should name the level (for example, L4) and match the diagnosis on the claim.",
          "No subluxation finding on a follow-up visit. Medicare expects the presence or absence of subluxation to be documented at every visit, not only the first one.",
          "A P.A.R.T. exam missing the required finding. Two of the four findings are needed, and one must be asymmetry/misalignment or range-of-motion abnormality.",
          "An X-ray outside the window. If you use an X-ray to show the subluxation, it must be taken within 12 months before or 3 months after treatment starts.",
          "A treatment plan that's missing pieces or out of date: no visit frequency and duration, no specific goals, no objective measures, or no start date.",
          "Follow-up notes that don't compare. Each subsequent visit should note changes since the last visit and evaluate whether treatment is working.",
          "Copy-forward notes. When visit after visit reads word for word the same, reviewers can treat the notes as cloned and deny them.",
          "Missing or unverifiable signatures. For EHR records, CMS asks practices to include their electronic signature policy when they send records.",
        ],
      },
      {
        type: "h2",
        text: "The 6% that's easiest to prevent: no documentation at all",
      },
      {
        type: "p",
        text: "A \"no documentation\" error usually means a records request went unanswered, arrived late, or went to an old address. That's a payment lost without anyone ever looking at the care. Keep your mailing address current with your Medicare contractor, route every additional documentation request (ADR) to one person, and track the due date.",
      },
      {
        type: "ul",
        items: [
          "Send the full episode, not only the date of service requested: the initial exam, the treatment plan, X-ray or exam findings, and the notes around that visit.",
          "Include your electronic signature policy if your notes are signed in an EHR.",
          "Make sure every page shows the patient's name and the date of service.",
          "Keep a copy of exactly what you sent and when.",
        ],
      },
      {
        type: "h2",
        text: "A pre-claim checklist for Medicare visits",
      },
      {
        type: "p",
        text: "The cheapest time to fix a documentation gap is before the claim goes out. A quick check on every Medicare visit catches most of the problems reviewers find:",
      },
      {
        type: "ul",
        items: [
          "Is the subluxation level documented for this visit, and does it match the primary diagnosis on the claim?",
          "Is there a current, complete treatment plan, and is a re-evaluation due?",
          "Does the note show change since the last visit and progress toward the plan's goals?",
          "Is the care still active treatment? If so, the AT modifier applies. If the patient has plateaued, it's maintenance, and an ABN should be on file.",
          "Is the note signed and dated?",
        ],
      },
      {
        type: "plink",
        text: "For the modifiers, ABNs and the full P.A.R.T. breakdown, see our guide to",
        href: "/blog/medicare-chiropractic-compliance-abn-maintenance-care",
        linkText: "Medicare chiropractic compliance",
        after: ".",
      },
      {
        type: "h2",
        text: "Make documentation part of your billing workflow",
      },
      {
        type: "p",
        text: "MYRI works only with chiropractic practices, so Medicare's documentation rules are part of our everyday billing work. When a Medicare claim's note is missing a subluxation level, a current treatment plan, or a signature, we flag it to your office before the claim goes out, so it can be fixed while the visit is still fresh.",
      },
      {
        type: "plink",
        text: "Want a one-page version for your front desk?",
        href: "/medicare-cheat-sheet",
        linkText: "Get the free Medicare cheat sheet",
        after: ", or call (321) 414-1896 for a free 30-day billing review of your recent Medicare claims.",
      },
    ],
    faqs: [
      {
        q: "What is the main reason Medicare recoups chiropractic payments?",
        a: "Documentation. In CMS's 2025 reporting period, insufficient documentation caused 89.5% of improper Medicare chiropractic payments and missing documentation caused another 6%, for a combined 95.5%.",
      },
      {
        q: "What is the Medicare improper payment rate for chiropractic services?",
        a: "CMS reported an improper payment rate of 30.4% for chiropractic services in its 2025 reporting period, a projected $144 million, down from 33.6% in 2024.",
      },
      {
        q: "Does Medicare require an X-ray to show a subluxation?",
        a: "No. A subluxation can be shown by X-ray or by a physical exam using P.A.R.T. If an X-ray is used, it must be taken within 12 months before or 3 months after the start of treatment.",
      },
      {
        q: "What should every follow-up visit note include for Medicare?",
        a: "A review of the chief complaint, changes since the last visit, a P.A.R.T. exam of the area treated, the presence or absence of subluxation, an assessment of change in the patient's condition, and an evaluation of whether treatment is working.",
      },
    ],
  },
  {
    slug: "january-deductible-reset-chiropractic-cash-flow",
    title: "The January Deductible Reset: How Chiropractic Practices Protect Cash Flow in Q1",
    excerpt:
      "Deductibles reset on January 1, patients change plans, and Medicare's 2027 rates have been a moving target. Here's how to keep collections steady through the slowest, messiest months of the billing year.",
    date: "2026-12-05",
    updated: "2026-12-30",
    readTime: "7 min read",
    metaTitle: "January Deductible Reset: Protect Chiropractic Cash Flow",
    metaDescription:
      "Deductibles reset January 1, and Medicare's 2027 pay cut has been offset. A practical Q1 plan for chiropractic practices to keep collections steady.",
    body: [
      {
        type: "p",
        text: "Ask any chiropractic office manager about January and you'll hear the same story: the schedule is full, but the money is slow. On January 1, most patients' deductibles go back to zero, many switch insurance plans during open enrollment, and visit limits start over. For a few months, more of every visit becomes the patient's responsibility, and practices that aren't ready end up with surprise balances, unhappy patients, and a dip in cash flow.",
      },
      {
        type: "h2",
        text: "Why the first quarter hits chiropractic practices hard",
      },
      {
        type: "p",
        text: "Chiropractic visits are frequent and relatively low-cost, so in January most of them land entirely inside the patient's deductible. A patient who paid a $25 copay in November may owe the full allowed amount for every visit in January. Deductibles also keep growing: KFF's 2026 Employer Health Benefits Survey puts the average single-coverage deductible at $1,955, and Marketplace plans averaged $3,786 in 2026 after a record jump. That's a lot of visits paid out of pocket before insurance pays anything.",
      },
      {
        type: "ul",
        items: [
          "More of each visit shifts to patient responsibility, so collecting at the front desk matters more than ever.",
          "Patients who changed plans may now be out of network, need a new authorization, or have a different chiropractic benefits manager.",
          "Patients who don't understand the reset are more likely to cancel or dispute a bill they didn't expect.",
        ],
      },
      {
        type: "h2",
        text: "Medicare rates in 2027: the cut was offset",
      },
      {
        type: "p",
        text: "Medicare practices were bracing for a 2.31% cut on January 1, 2027. CMS had lowered the conversion factor in its final rule, but Congress then passed two laws in December. The first raised payments by 2.365% for most clinicians through March 31, and the second, the Health Care Extenders and Improvement Act, carries that increase through December 31, 2027. The conversion factor works out to about $33.40, nearly the same as in 2026. Payment for an individual code can still move a little. Medicare's Part B deductible also rises to $292, up from $283.",
      },
      {
        type: "ul",
        items: [
          "Load your Medicare contractor's 2027 fee schedule for your locality, and check that it includes the December increase. Files downloaded in November may show the lower rates.",
          "Update your patient cost estimates so Medicare patients aren't quoted 2026 amounts.",
          "Make sure ABNs are current for any maintenance care you expect Medicare to deny.",
        ],
      },
      {
        type: "h2",
        text: "A Q1 plan to keep collections steady",
      },
      {
        type: "p",
        text: "The goal is simple: no patient should be surprised by what they owe, and nothing should be billed to a plan that no longer applies. These steps get you there.",
      },
      {
        type: "ul",
        items: [
          "Re-verify benefits for every active patient before or at their first visit of the year: plan, deductible, coinsurance, visit limits and authorization rules.",
          "Ask every patient one question at check-in: \"Has your insurance changed this year?\" Scan the new card even if they say no.",
          "Give patients a written estimate of what they'll owe per visit until the deductible is met.",
          "Collect the patient portion at the time of service, and keep a card on file for balances after insurance pays.",
          "Offer care plans or payment plans for patients facing high deductibles, so they stay in care instead of dropping off.",
          "Watch your A/R weekly in January and February, and work any eligibility denials the day they come back.",
        ],
      },
      {
        type: "h2",
        text: "Talk to patients before the bill does",
      },
      {
        type: "p",
        text: "The deductible reset frustrates patients most when they find out from a statement. A short message in December or early January (a text, an email, or a sign at the front desk) explaining that deductibles reset and that your team will help them understand their costs heads off most of the pushback. When the bill does arrive, a clear statement makes it easier to pay.",
      },
      {
        type: "plink",
        text: "For tips on statements patients can actually follow, see our guide to",
        href: "/blog/patient-billing-statements-patients-understand",
        linkText: "patient billing statements patients understand",
        after: ".",
      },
      {
        type: "h2",
        text: "Start 2027 with a clear picture",
      },
      {
        type: "p",
        text: "MYRI handles chiropractic billing remotely for practices in all 50 states, working inside the EHR you already use. During the first quarter, we re-verify benefits, update fee schedules, post every payment, and follow up on every open claim, so the January slowdown doesn't turn into lost revenue.",
      },
      {
        type: "plink",
        text: "Want to know where you stand before January 1?",
        href: "/revenuescan",
        linkText: "Run the free RevenueScan check",
        after: ", or call (321) 414-1896 for a free 30-day billing review.",
      },
    ],
    faqs: [
      {
        q: "When do insurance deductibles reset?",
        a: "For most patients, deductibles reset on January 1. Some employer plans run on a different plan year, so it's worth confirming each patient's plan year when you verify benefits.",
      },
      {
        q: "Do chiropractic visit limits reset in January?",
        a: "On most calendar-year plans, yes. Visit counts start over along with the deductible. Plans with a different plan year reset on their own renewal date.",
      },
      {
        q: "Is Medicare cutting chiropractic payments in 2027?",
        a: "CMS finalized a 2.31% cut to the conversion factor, but laws passed in December 2026 raise payments by 2.365% for most clinicians through December 31, 2027. That offsets the cut, so the rate is about the same as in 2026.",
      },
      {
        q: "How can a chiropractic practice protect cash flow in January?",
        a: "Re-verify every patient's benefits at their first visit of the year, give written estimates while deductibles are unmet, collect the patient portion at the time of service, offer payment plans, and review A/R weekly.",
      },
    ],
  },
  {
    slug: "free-chiropractic-billing-check-revenuescan",
    title: "Check Your Chiropractic Billing in 5 Minutes with RevenueScan",
    excerpt:
      "RevenueScan is MYRI's free chiropractic billing audit tool. Here is how to pull the numbers, what your collection rate, denial rate and aged A/R are telling you, and what to do next.",
    date: "2026-11-29",
    readTime: "6 min read",
    metaTitle: "Free Chiropractic Billing Check in 5 Minutes | MYRI",
    metaDescription:
      "How to check your chiropractic billing in 5 minutes with RevenueScan, MYRI's free tool: pull the numbers, read your benchmarks, and know what to fix first.",
    body: [
      {
        type: "p",
        text: "Most chiropractic practice owners can tell you how many patients they saw last month. Far fewer can tell you what share of the money they earned actually came in, how many claims were denied, or how much has been sitting unpaid for more than 90 days. Those three numbers decide whether your billing is working. RevenueScan is a free tool we built so any practice can check them in about five minutes, without sharing patient information or talking to anyone.",
      },
      {
        type: "h2",
        text: "What RevenueScan is",
      },
      {
        type: "p",
        text: "RevenueScan is a free, self-service chiropractic billing audit on our website. You enter your billing totals for each insurance payer, and it compares your results with published industry benchmarks, flags the balances worth reviewing, and estimates how much revenue may be recoverable. It runs in your web browser, uses totals only, and never asks for patient names, dates of birth, member IDs or claim details.",
      },
      {
        type: "plink",
        text: "You can try it now with sample numbers:",
        href: "/revenuescan",
        linkText: "run the free RevenueScan audit",
        after: ".",
      },
      {
        type: "h2",
        text: "The three numbers it checks",
      },
      {
        type: "ul",
        items: [
          "Net collection rate: payments divided by billed charges minus contractual adjustments. This is the share of collectible money you actually received. The American Academy of Family Physicians sets 95% as the minimum.",
          "Claim denial rate: denied claims divided by total claims, overall and for each payer. The industry average is 5% to 10%, and the target is below 5%.",
          "A/R over 90 days: the share of your unpaid balance that is more than 90 days old. A widely used guideline is to keep it below 15% to 20%, because older claims get harder to collect as filing and appeal deadlines pass.",
        ],
      },
      {
        type: "p",
        text: "It also totals the denied balances that are still unpaid and, if you enter contracted and actual payments for the same claims, any underpayments. From those it gives a conservative estimate of recoverable revenue: half of the denied open balance plus confirmed underpayments. It is a starting point for review, not a guarantee.",
      },
      {
        type: "quote",
        text: "You can't fix what you don't measure. Five minutes with three numbers tells you more than a stack of reports you never open.",
      },
      {
        type: "h2",
        text: "How to pull the numbers from your software",
      },
      {
        type: "p",
        text: "You don't need a special export. Pick one period, such as the last three months, and use it for every number:",
      },
      {
        type: "ul",
        items: [
          "Run a summary of billed charges, payments and adjustments or write-offs, grouped by insurance company.",
          "Run an A/R aging report by insurance to find each payer's unpaid balance and the amount older than 90 days.",
          "Count claims and denials for each payer, and note how much is still unpaid on the denied claims.",
          "Enter one row per payer, and combine small payers into \"Other commercial\". RevenueScan calculates the open balance for you.",
        ],
      },
      {
        type: "p",
        text: "In ChiroTouch, reports such as aged outstanding claims and claim reconciliation by insurance company usually hold these figures. In Jane, start with the accounts receivable and insurance claims reports. Tebra, ClinicMind, Genesis, SimplePractice and other systems have similar payer and aging reports, though report names vary by version.",
      },
      {
        type: "h2",
        text: "What your results are telling you",
      },
      {
        type: "ul",
        items: [
          "A low net collection rate usually means money is being left behind: unworked denials, claims that were never followed up, or payments that don't match your contracts.",
          "A high denial rate points to problems before the claim goes out, such as eligibility not verified, missing authorizations, documentation gaps or coding and modifier errors. Check which payers deny most.",
          "A large share of A/R over 90 days means claims are aging without follow-up. Every week that passes brings them closer to timely filing and appeal deadlines.",
          "A big denied open balance is often the fastest win, because many denials can be corrected and resubmitted.",
        ],
      },
      {
        type: "plink",
        text: "If denials are your biggest finding, start with",
        href: "/blog/why-chiropractic-claims-get-denied",
        linkText: "why chiropractic claims get denied",
        after: ", then see how a fast appeal process works.",
      },
      {
        type: "h2",
        text: "What happens to your data",
      },
      {
        type: "p",
        text: "The audit runs entirely in your browser, and your numbers are not sent anywhere while you use it. If you want the full PDF report, you enter your name, practice and email and tick a consent box. Only then are your contact details and practice-level summary totals sent to MYRI, so a billing specialist can follow up. Payer names, per-payer figures and patient information are never sent.",
      },
      {
        type: "h2",
        text: "RevenueScan vs. a full billing audit",
      },
      {
        type: "p",
        text: "RevenueScan is a quick check based on totals you enter. It shows where to look, but it can't see individual claims, coding or documentation. A full chiropractic billing audit goes further: a specialist reviews your actual claims, denial patterns, coding and payer contracts, and explains exactly what to fix.",
      },
      {
        type: "plink",
        text: "For what that involves, see",
        href: "/blog/what-happens-during-a-chiropractic-billing-audit",
        linkText: "what actually happens during a chiropractic billing audit",
        after: ".",
      },
      {
        type: "h2",
        text: "Run your free check",
      },
      {
        type: "p",
        text: "MYRI Medical Billing is a chiropractic-only billing company based in Lake Mary, Florida, serving practices in all 50 states. Run RevenueScan to see your numbers today, and if they raise questions, request our free 30-day billing review and a specialist will walk you through what to fix first.",
      },
    ],
    faqs: [
      {
        q: "Is RevenueScan free?",
        a: "Yes. RevenueScan is a free chiropractic billing audit tool on the MYRI Medical Billing website. You can run it and see your results without an account. The detailed PDF report asks for your contact details so a billing specialist can offer to review it with you, also at no cost.",
      },
      {
        q: "What information do I need to use RevenueScan?",
        a: "Billing totals for each insurance payer for one period: number of claims and denials, billed charges, payments, adjustments, the unpaid amount on denied claims, and the unpaid amount older than 90 days. No patient information is needed or allowed.",
      },
      {
        q: "What is a good collection rate for a chiropractic practice?",
        a: "A net collection rate of 95% or higher is the commonly cited minimum. Net collection rate is payments divided by billed charges minus contractual adjustments.",
      },
      {
        q: "Does RevenueScan replace a billing audit?",
        a: "No. RevenueScan is a quick, totals-based check that shows where to look. A full billing audit reviews your actual claims, denials, coding and payer contracts to find specific problems and fixes.",
      },
    ],
  },
  {
    slug: "lessons-from-7-years-of-chiropractic-billing",
    title: "7 Years of Chiropractic Billing: The Lessons That Get Practices Paid",
    excerpt:
      "What more than seven years of chiropractic revenue cycle work has taught us: why January is the riskiest month, why payers change quietly, and the three numbers every practice owner should check monthly.",
    date: "2026-11-24",
    readTime: "6 min read",
    metaTitle: "7 Years of Chiropractic Billing: Lessons Learned | MYRI",
    metaDescription:
      "Lessons from 7+ years of chiropractic billing: why January is the riskiest month, how payers change quietly, and the 3 numbers to check monthly.",
    body: [
      {
        type: "p",
        text: "After more than seven years in chiropractic revenue cycle management, the biggest lesson is simple: practices rarely lose money to one big mistake. They lose it to small, predictable gaps that repeat every year, like outdated insurance on file in January, payer rule changes nobody read, and numbers nobody checks. Here are the lessons that matter most, and what to do about each one.",
      },
      {
        type: "h2",
        text: "Lesson 1: January is the riskiest month of the year",
      },
      {
        type: "p",
        text: "More changes hit a chiropractic practice's billing on January 1 than at any other time of year. Patients start the year with new plans, new cards, and new deductibles, while payers and Medicare roll out new rates and rules. A claim built on last year's information can be denied or paid wrong, and the problem often isn't noticed until February or March.",
      },
      {
        type: "ul",
        items: [
          "Deductibles reset. Patients who owed nothing in December may owe the full visit in January, so collect at the time of service.",
          "Insurance changes. Open enrollment means new plans, member IDs, and payers. Scan a new card at every patient's first visit of the year.",
          "Visit limits restart. Most calendar-year plans reset chiropractic visit limits, but plan years don't always start in January. Verify, don't assume.",
          "Codes and rates update. New CPT codes and the Medicare Physician Fee Schedule take effect January 1, so fee schedules and EHR settings need a review.",
        ],
      },
      {
        type: "quote",
        text: "The claim that gets denied in February usually went wrong at the front desk in the first week of January.",
      },
      {
        type: "plink",
        text: "For a full first-quarter plan, read our guide to",
        href: "/blog/january-deductible-reset-chiropractic-cash-flow",
        linkText: "the January deductible reset",
        after: ".",
      },
      {
        type: "h2",
        text: "Lesson 2: Payers change their rules quietly",
      },
      {
        type: "p",
        text: "Insurance companies rarely announce changes in a way a busy practice will notice. New prior authorization requirements, updated documentation rules, and policy changes usually arrive in provider bulletins or portal notices. The first sign of a change is often a denial. Someone needs to read payer updates for every major plan you bill, and update your workflows before the denials start.",
      },
      {
        type: "h2",
        text: "Lesson 3: Steady habits beat catch-up days",
      },
      {
        type: "p",
        text: "The practices with the healthiest collections aren't the ones with the fanciest software. They're the ones that do the same few things every week, without exception:",
      },
      {
        type: "ul",
        items: [
          "Send claims within a day or two of the visit, not in a batch at month end.",
          "Post payments and ERAs as they arrive, so balances are always current.",
          "Work rejections and denials the same week they come in, while deadlines are far away.",
          "Follow up on any claim with no response after 30 days.",
        ],
      },
      {
        type: "p",
        text: "Saving billing for a catch-up day feels efficient, but it lets timely filing windows close and small problems pile up.",
      },
      {
        type: "h2",
        text: "Lesson 4: Three numbers tell you almost everything",
      },
      {
        type: "p",
        text: "You don't need a long report to know whether your billing is healthy. Check these three numbers every month:",
      },
      {
        type: "ul",
        items: [
          "Days in A/R: how long, on average, it takes to get paid. Commonly cited targets for chiropractic are under 30 to 40 days.",
          "Clean claim rate: the share of claims paid on the first submission. A common benchmark is 95% or higher.",
          "Collections vs. expected: what you actually collected compared with what your contracts say you should have. A gap here means underpayments or unworked denials.",
        ],
      },
      {
        type: "p",
        text: "If your billing company or software can't give you these numbers each month, that is a finding in itself.",
      },
      {
        type: "h2",
        text: "Lesson 5: Patients pay when they understand the bill",
      },
      {
        type: "p",
        text: "Patient balances have grown as deductibles have risen, and confusing statements are one of the main reasons patients put off paying. Clear statements, cost estimates at the first visit, and a simple way to pay online do more for patient collections than reminder calls.",
      },
      {
        type: "plink",
        text: "For what a clear statement looks like, see",
        href: "/blog/patient-billing-statements-patients-understand",
        linkText: "patient billing statements your patients actually understand",
        after: ".",
      },
      {
        type: "h2",
        text: "A start-of-year checklist for your practice",
      },
      {
        type: "ul",
        items: [
          "Re-verify insurance and scan a new card for every patient at their first visit of the new year.",
          "Confirm each plan's deductible, copay, and remaining chiropractic visits before treatment.",
          "Update your fee schedule and EHR settings for the new year's codes and Medicare rates.",
          "Renew Medicare ABNs where your workflow requires them, and review maintenance care patients.",
          "Read the January provider bulletins from your top payers.",
          "Set a monthly date to review days in A/R, clean claim rate, and collections vs. expected.",
        ],
      },
      {
        type: "h2",
        text: "Start the year with a billing review",
      },
      {
        type: "p",
        text: "MYRI Medical Billing is a chiropractic-only billing company based in Lake Mary, Florida, serving practices in all 50 states. Our free 30-day billing review looks at your recent claims, denials, and payments, and shows you where money is getting stuck before the new year adds new problems. No cost, no obligation, and no need to change your EHR.",
      },
    ],
    faqs: [
      {
        q: "Why do chiropractic claims get denied more in January?",
        a: "Deductibles reset, patients change plans during open enrollment, visit limits restart, and new codes and Medicare rates take effect on January 1. Claims built on last year's insurance or fee information are more likely to be denied or underpaid.",
      },
      {
        q: "What should a chiropractic practice check at the start of the year?",
        a: "Re-verify every patient's insurance at their first visit of the year, confirm deductibles and remaining visits, update fee schedules and EHR settings, renew ABNs where needed, and read your top payers' January bulletins.",
      },
      {
        q: "What are good billing benchmarks for a chiropractic practice?",
        a: "Commonly cited benchmarks are days in A/R under 30 to 40 days and a clean claim rate of 95% or higher. Collections should also match what your payer contracts say you should be paid.",
      },
      {
        q: "How long has MYRI Medical Billing worked in chiropractic billing?",
        a: "MYRI's team has more than seven years of experience in chiropractic revenue cycle management, and the company works exclusively with chiropractic practices.",
      },
    ],
  },
  {
    slug: "florida-pip-billing-for-chiropractors",
    title: "Florida PIP Billing for Chiropractors: The 14-Day Rule, EMC, and Getting Paid",
    excerpt:
      "How Florida's no-fault PIP rules work for chiropractic practices in 2027: the 14-day rule, the $2,500 vs. $10,000 limit, the fee schedule, the 35-day billing deadline, and demand letters.",
    date: "2026-11-20",
    updated: "2026-12-30",
    readTime: "8 min read",
    metaTitle: "Florida PIP Billing for Chiropractors (2027 Guide) | MYRI",
    metaDescription:
      "Florida PIP billing for chiropractors: the 14-day rule, EMC and the $2,500 limit, the 200% Medicare fee schedule, the 35-day deadline, and demand letters.",
    body: [
      {
        type: "p",
        text: "Florida PIP billing works differently from health insurance billing, and small mistakes cost chiropractic practices the whole claim. Under Florida's no-fault law (Florida Statutes § 627.736), a patient's own auto policy pays for injury care after a crash, but only if treatment starts within 14 days, only up to $2,500 unless an emergency medical condition is documented, and only if your bills reach the insurer on time and in the right form. Here's how each rule works and what your office should do about it.",
      },
      {
        type: "h2",
        text: "Is Florida PIP still the law in 2027?",
      },
      {
        type: "p",
        text: "Yes. Florida still requires $10,000 in personal injury protection (PIP) coverage. Bills to repeal the no-fault system were filed again in 2026 (SB 522 and HB 769), but both died in committee when the session ended on March 13, 2026. Some articles and AI answers claim PIP ended on July 1, 2026, or ends on January 1, 2027. Neither is true, so keep billing PIP as usual and tell patients who ask that their coverage still applies. The next regular legislative session starts March 2, 2027, and another repeal bill is possible.",
      },
      {
        type: "h2",
        text: "The 14-day rule",
      },
      {
        type: "p",
        text: "PIP medical benefits are only available if the patient receives initial services and care within 14 days after the motor vehicle accident. Chiropractic physicians are among the providers who can deliver that initial care. If the first visit falls on day 15 or later, PIP won't pay for medical care at all.",
      },
      {
        type: "ul",
        items: [
          "Ask every new patient whether their visit relates to a car accident, and record the accident date at intake.",
          "Schedule accident patients quickly. A same-week appointment protects their coverage.",
          "Document the accident date and the date of first care clearly in the initial note.",
        ],
      },
      {
        type: "h2",
        text: "Can a chiropractor do a PIP evaluation in Florida?",
      },
      {
        type: "p",
        text: "Yes. A licensed chiropractic physician can perform the first PIP evaluation and provide initial care, as long as that visit happens within 14 days of the accident. The one thing a chiropractor can't do is decide that the patient had an emergency medical condition, which is what opens the full $10,000 in benefits.",
      },
      {
        type: "p",
        text: "Record the accident date, the symptoms and your exam findings at that first visit. If the injuries look serious enough to need more care, refer the patient for a medical evaluation early and ask for a copy of the determination.",
      },
      {
        type: "h2",
        text: "Emergency medical condition (EMC): the $2,500 vs. $10,000 question",
      },
      {
        type: "p",
        text: "The full $10,000 is only available when a qualifying provider determines the patient had an emergency medical condition. A chiropractor can provide initial care but can't make the EMC determination. That has to come from a medical or osteopathic physician, a dentist, a physician assistant, or an advanced practice registered nurse. Without that determination, reimbursement is limited to $2,500. Florida's statute sets that limit when a provider finds there was no emergency medical condition, and a 2016 state appeals court decision (Medical Center of the Palm Beaches v. USAA) applied it when no provider made a finding at all. A chiropractor's own finding that there was no emergency medical condition also counts, so be careful how you word that in your notes.",
      },
      {
        type: "p",
        text: "For a chiropractic practice, that means building referral relationships with medical providers who can evaluate accident patients, and getting the EMC documentation into the patient's file early. When a patient's care plan will clearly run past $2,500, the EMC status should be settled before that point, not discovered when payments stop.",
      },
      {
        type: "h2",
        text: "What PIP pays: the fee schedule",
      },
      {
        type: "p",
        text: "Insurers that include the statutory fee schedule in their policy may limit reimbursement to 80% of a schedule of maximum charges. For most outpatient services, including chiropractic, that schedule is 200% of the allowable amount under the Medicare Part B participating physician fee schedule. In practice, each chiropractic code's PIP payment is tied to a Medicare rate, but not always this year's. The statute uses the schedule in effect on March 1, and that schedule applies to care given from March 1 through the end of the following February. The rate also can't fall below the 2007 Medicare amount.",
      },
      {
        type: "p",
        text: "So for a visit in January or February 2027, check the explanation of benefits (EOB) against the Medicare rates in effect on March 1, 2026. The 2027 rates start to matter for PIP on March 1, 2027. Fee schedule underpayments are common and easy to miss when nobody compares the math.",
      },
      {
        type: "h2",
        text: "Massage and acupuncture aren't covered",
      },
      {
        type: "p",
        text: "Florida's PIP statute specifically excludes massage therapy and acupuncture from medical benefits, regardless of who provides them. Bill only for covered services, and don't fold excluded services into other codes.",
      },
      {
        type: "h2",
        text: "Billing deadlines and paperwork",
      },
      {
        type: "ul",
        items: [
          "35-day rule: insurers don't have to pay charges for treatment rendered more than 35 days before the bill's postmark or electronic transmission date. Bill PIP claims weekly, not monthly.",
          "21-day notice: if you send the insurer notice that treatment has started within 21 days of the first examination or treatment, the window extends to 75 days. Send it for every PIP patient.",
          "CMS-1500: PIP bills must be submitted on a properly completed CMS-1500 form (or another form the state has approved), with current codes and the treating provider's professional license number.",
          "Keep proof of mailing or electronic submission dates. The postmark or transmission date is what counts.",
        ],
      },
      {
        type: "quote",
        text: "In PIP billing, the calendar matters as much as the code. A correct claim sent on day 36 can still go unpaid.",
      },
      {
        type: "h2",
        text: "When a PIP claim is denied or underpaid: the demand letter",
      },
      {
        type: "p",
        text: "Before any lawsuit over PIP benefits, Florida requires a written notice of intent to initiate litigation, often called a demand letter. It can't be sent until the claim is overdue, which is generally 30 days after the insurer gets written notice of the claim. It must go to the insurer by U.S. certified or registered mail, return receipt requested. If the insurer pays the overdue amount within 30 days of receiving it, plus interest and a 10% penalty of up to $250, no lawsuit can be filed over that claim. A clear, well-documented demand letter often resolves underpayments without going any further.",
      },
      {
        type: "h2",
        text: "A Florida PIP checklist for your front desk",
      },
      {
        type: "ul",
        items: [
          "At intake: record the accident date, the auto insurer, the claim number, and the adjuster's contact information.",
          "Confirm the first visit is within 14 days of the accident.",
          "Send the 21-day notice of initiation of treatment.",
          "Track EMC status, and follow up with the referring medical provider if it isn't documented.",
          "Watch the patient's running balance against the $2,500 or $10,000 limit.",
          "Submit CMS-1500 claims weekly, inside the 35-day window.",
          "Compare every payment to 80% of 200% of the Medicare Part B rate in effect on the March 1 that applies to the visit date, and send demand letters for underpayments.",
        ],
      },
      {
        type: "h2",
        text: "Get help with Florida PIP claims",
      },
      {
        type: "p",
        text: "MYRI is a chiropractic-only billing company based in Lake Mary, Florida, and PIP claims are part of our day-to-day work. Our free 30-day billing review checks your recent PIP claims for missed deadlines, EMC gaps, and fee schedule underpayments, so you can see what's recoverable. No cost, no obligation.",
      },
    ],
    faqs: [
      {
        q: "Is Florida PIP still required in 2027?",
        a: "Yes. Florida drivers must still carry $10,000 in PIP coverage. Repeal bills SB 522 and HB 769, which would have taken effect January 1, 2027, died in committee on March 13, 2026.",
      },
      {
        q: "Can a chiropractor treat a PIP patient in Florida?",
        a: "Yes. A licensed chiropractic physician can provide the initial services and care that must happen within 14 days of the accident. A chiropractor can't make the emergency medical condition determination needed to unlock the full $10,000.",
      },
      {
        q: "What is the $2,500 PIP limit in Florida?",
        a: "Without a documented emergency medical condition determined by a qualifying provider, such as a medical or osteopathic physician, dentist, physician assistant, or advanced practice registered nurse, PIP reimbursement for medical care is limited to $2,500.",
      },
      {
        q: "How much does Florida PIP pay for chiropractic services?",
        a: "Insurers using the statutory fee schedule may pay 80% of a maximum charge set at 200% of the Medicare Part B participating physician fee schedule, using the Medicare rates in effect on March 1 for care given from that date through the end of the next February.",
      },
      {
        q: "How long do chiropractors have to bill PIP in Florida?",
        a: "Insurers aren't required to pay charges for treatment rendered more than 35 days before the bill's postmark or electronic transmission date. Sending notice of initiation of treatment within 21 days of the first exam or treatment extends that to 75 days.",
      },
    ],
  },
  {
    slug: "how-to-choose-a-chiropractic-billing-company",
    title: "How to Choose a Chiropractic Billing Company: A Buyer's Checklist",
    excerpt:
      "The questions to ask, the pricing models to compare, the contract terms to read twice, and the red flags that should end the conversation.",
    date: "2026-11-19",
    updated: "2026-12-27",
    readTime: "8 min read",
    metaTitle: "Choosing the Best Chiropractic Billing Company | MYRI",
    metaDescription:
      "A buyer's checklist for hiring a chiropractic billing company: questions to ask, pricing models compared, contract terms to check, and red flags.",
    body: [
      {
        type: "p",
        text: "The right chiropractic billing company is one that specializes in chiropractic, shows you its work every month, prices in a way you can predict, and lets you leave without losing your data or your open claims. This checklist covers what to ask, how to compare pricing, which contract terms matter, and the red flags that should end the conversation, whichever company you end up choosing.",
      },
      {
        type: "plink",
        text: "Still deciding whether to outsource at all? Start with",
        href: "/blog/should-you-outsource-chiropractic-billing",
        linkText: "should you outsource your chiropractic billing",
        after: ". This guide assumes you've decided to, and are choosing who.",
      },
      {
        type: "h2",
        text: "1. Confirm they actually specialize in chiropractic",
      },
      {
        type: "p",
        text: "Chiropractic billing has rules general billers often miss: spinal-region coding for 98940–98942, the Medicare AT modifier and ABNs, PIP and auto claims, and payer visit limits. Many companies list chiropractic as one of dozens of specialties. Ask questions that only a chiropractic specialist answers easily:",
      },
      {
        type: "ul",
        items: [
          "How do you decide between 98940, 98941, and 98942?",
          "When do you switch a Medicare patient from the AT modifier to GA, and what paperwork does that require?",
          "How do you handle PIP or auto claims in my state?",
          "What share of your current clients are chiropractic practices?",
        ],
      },
      {
        type: "h2",
        text: "2. Compare pricing models on your real numbers",
      },
      {
        type: "p",
        text: "Billing companies usually charge in one of three ways. None is better in general; the right one depends on your volume and how much work you hand over.",
      },
      {
        type: "ul",
        items: [
          "Percentage of collections: the company earns a share of what you collect, so its income rises when yours does. Ask whether the percentage applies to all collections or only insurance payments, and whether there's a monthly minimum.",
          "Flat fee per claim: predictable and often cheaper for lower-volume practices, but check whether denial follow-up and appeals cost extra.",
          "Bundled monthly plan: one price for a defined set of services. Get the list of what's included in writing.",
        ],
      },
      {
        type: "p",
        text: "To compare fairly, ask each company to price the same last three months of your actual volume, and add up every fee: setup, minimums, credentialing, patient statements, and anything billed per item.",
      },
      {
        type: "h2",
        text: "3. Ask what you'll see every month",
      },
      {
        type: "p",
        text: "A good billing company makes its performance easy to check. Ask for a sample monthly report and look for:",
      },
      {
        type: "ul",
        items: [
          "Charges, payments, and adjustments for the month.",
          "A/R aging by payer, including how much is over 90 days.",
          "Denials by reason, and what happened to each one.",
          "Days in A/R and how it's trending.",
        ],
      },
      {
        type: "plink",
        text: "For the benchmarks worth tracking, see",
        href: "/blog/what-happens-during-a-chiropractic-billing-audit",
        linkText: "what happens during a chiropractic billing audit",
        after: ".",
      },
      {
        type: "h2",
        text: "4. Read the contract for these five terms",
      },
      {
        type: "ul",
        items: [
          "Term and cancellation: how much notice you need to give, and whether there's a fee to leave early.",
          "Open claims after you leave: who works the claims still in process, and what that costs.",
          "Data ownership: your patient and billing data should stay in your system and remain yours.",
          "HIPAA Business Associate Agreement: it should be signed before any patient information is shared.",
          "Who does the work: whether claims are handled by the company's own staff or passed to subcontractors, and where.",
        ],
      },
      {
        type: "h2",
        text: "5. Check how they'll work with your software",
      },
      {
        type: "plink",
        text: "Switching EHRs to suit a billing company is rarely worth it. Ask whether they'll work inside the system you already use, with their own login. See",
        href: "/blog/chiropractic-billing-with-your-existing-ehr",
        linkText: "how outsourced billing works inside your current EHR",
        after: " for what that setup looks like.",
      },
      {
        type: "h2",
        text: "Red flags that should end the conversation",
      },
      {
        type: "ul",
        items: [
          "They want an existing staff member's login instead of their own user account.",
          "They can't or won't sign a BAA before starting.",
          "They promise specific results, like a guaranteed collection increase, before looking at your data.",
          "They can't show a sample report.",
          "The contract makes it hard or expensive to leave, or unclear who owns your data.",
          "They recommend billing codes or modifiers your documentation doesn't support.",
        ],
      },
      {
        type: "quote",
        text: "The best test is simple: ask them to review your recent claims before you sign anything, and see what they find.",
      },
      {
        type: "h2",
        text: "A short interview script",
      },
      {
        type: "ul",
        items: [
          "What chiropractic-specific mistakes do you see most often in a new client's billing?",
          "Walk me through what happens to a denied claim, from the day it's denied.",
          "What will my monthly report show, and can I see a sample?",
          "What exactly does your price include, and what costs extra?",
          "If I leave, what happens to my open claims and my data?",
        ],
      },
      {"type":"h2","text":"How to choose the best chiropractic billing company for a small office"},
      {"type":"p","text":"Ask each finalist for a written quote using your last three months of activity and a sample report using fictional data. Have them walk through one rejection, one partial payment and one denial that needs clinical input. Record who would take the next step in each case."},
      {"type":"h2","text":"Compare the full first-year cost"},
      {"type":"p","text":"Imagine your practice collects $30,000 a month on 300 claims. One bid charges 5% of collections plus $900 for setup. Another charges $4.75 per claim plus $2,100 for setup. With steady volume, the first bid costs $18,900 in year one and the second costs $19,200. The per-claim bid costs $75 less each month but $300 more in the first year."},
      {"type":"p","text":"These are hypothetical bids. Setup fees vary by practice size and billing requirements. Ask whether the percentage applies to patient payments and whether the vendor bills again for corrected claims. Recalculate with a slow month before deciding."},
      {"type":"h2","text":"Score each answer before signing"},
      {"type":"p","text":"Give two points for a written commitment with an example, one for a verbal answer and zero for an unanswered question. Compare scores out of 10. Resolve any access or contractual concern before signing regardless of the total."},
      {"type":"ul","items":["Fees. Does the quote identify minimums, setup charges, cancellation costs and work excluded from the base rate?","Staffing. Who covers your account when the assigned biller is away?","Denials. Who tracks deadlines and handles older unpaid claims after transition?","Reporting. Can you trace a sample payment to the remittance?","Exit. Who returns records, removes access and follows open balances when the agreement ends?"]},
      {"type":"plink","text":"For a lower-volume example, see","linkText":"billing for solo and small chiropractic practices","href":"/small-practice-chiropractic-billing","after":"."},
      {
        type: "h2",
        text: "Try before you commit",
      },
      {
        type: "p",
        text: "Many chiropractic billing companies, including MYRI, offer a free review of your recent billing. It's the easiest way to see how a company thinks before signing a contract. MYRI's free 30-day billing review starts with a signed BAA and can use four standard reports instead of a login, so you can judge the findings without giving up any access.",
      },
    ],
    faqs: [
      {
        q: "What should I look for in a chiropractic billing company?",
        a: "Look for chiropractic specialization, clear monthly reporting, pricing you can predict, a signed HIPAA Business Associate Agreement before any data is shared, and a contract that lets you leave without losing your data or open claims.",
      },
      {
        q: "How do chiropractic billing companies charge?",
        a: "Most charge a percentage of collections, a flat fee per claim, or a bundled monthly price. Compare them by pricing your actual recent volume and adding every fee, including minimums, setup, and charges for appeals or statements.",
      },
      {
        q: "What questions should I ask a billing company before hiring?",
        a: "Ask how they choose between CPT 98940, 98941, and 98942, how they handle the Medicare AT and GA modifiers, what their monthly report shows, what the price includes, and what happens to your open claims and data if you leave.",
      },
      {
        q: "What are red flags when hiring a medical billing company?",
        a: "Red flags include asking for a staff member's login, refusing to sign a BAA, guaranteeing results before reviewing your data, having no sample report, and contracts that make leaving costly or leave data ownership unclear.",
      },
    ],
  },
  {
    slug: "chiropractic-billing-with-your-existing-ehr",
    title: "Keep Your EHR: How Outsourced Chiropractic Billing Works Inside Your Current Software",
    excerpt:
      "You don't have to switch software to outsource your billing. Here's how MYRI works inside ChiroTouch, Jane App, ECLIPSE, Genesis, and other systems, and what stays in your control.",
    date: "2026-11-18",
    readTime: "6 min read",
    metaTitle:
      "Outsource Chiropractic Billing Without Switching EHRs | MYRI",
    metaDescription:
      "How outsourced chiropractic billing works inside your current EHR (ChiroTouch, Jane App, ECLIPSE, Genesis, Tebra): setup, access, and security.",
    body: [
      {
        type: "p",
        text: "You don't need to change your EHR to outsource your chiropractic billing. MYRI works inside the software your practice already uses, with our own secure user account, so your notes, scheduling, and patient records stay exactly where they are. Your team keeps treating patients the way they do today, and we take over the claims, payments, denials, and follow-up from inside the same system.",
      },
      {
        type: "h2",
        text: "Why switching software is the wrong place to start",
      },
      {
        type: "p",
        text: "Some billing companies require practices to move onto their preferred platform. For a chiropractic office, that usually means:",
      },
      {
        type: "ul",
        items: [
          "Migrating years of patient records, notes, and open balances, and hoping nothing gets lost.",
          "Retraining the front desk and doctors on new charting and scheduling screens.",
          "Paying for a new subscription while the old one winds down.",
          "Re-enrolling with your clearinghouse and resetting electronic remittances (ERAs), which can delay payments for weeks.",
        ],
      },
      {
        type: "p",
        text: "None of that improves your collections. The problems that cost practices money, like coding errors, unworked denials, and aging A/R, come from how billing is handled, not which software it's handled in.",
      },
      {
        type: "h2",
        text: "Systems we work in",
      },
      {
        type: "p",
        text: "We regularly work in the systems chiropractic practices use most, including:",
      },
      {
        type: "ul",
        items: [
          "ChiroTouch (including the cloud version)",
          "Jane App",
          "ECLIPSE",
          "Genesis",
          "ChiroFusion",
          "DrChrono",
          "Tebra (formerly Kareo)",
        ],
      },
      {
        type: "p",
        text: "Don't see yours? If your software lets you add a separate user with billing permissions and export standard reports, we can almost always work in it. Ask us and we'll confirm before you commit to anything.",
      },
      {
        type: "h2",
        text: "How setup works, step by step",
      },
      {
        type: "ul",
        items: [
          "Sign a HIPAA Business Associate Agreement. No patient information is shared until this is in place.",
          "Create a MYRI user in your system. We walk your office manager through it on a short screen-share, with billing permissions only. You never share an existing staff login.",
          "Review your clearinghouse and payer setup. We confirm claims and ERAs are flowing to the right place, and flag any payer where ERA enrollment is missing.",
          "Check fee schedules and payer settings so charges and expected payments are accurate from day one.",
          "Agree on the handoff: how your team posts visits and charges, and when we pick them up for claim submission.",
        ],
      },
      {
        type: "plink",
        text: "Not sure what you'd gain? See",
        href: "/blog/should-you-outsource-chiropractic-billing",
        linkText: "should you outsource your chiropractic billing",
        after: " for an honest comparison with keeping it in-house.",
      },
      {
        type: "h2",
        text: "What stays with your team, and what we handle",
      },
      {
        type: "p",
        text: "Your practice keeps doing what only you can do:",
      },
      {
        type: "ul",
        items: [
          "Clinical notes and documentation.",
          "Scheduling, check-in, and collecting copays at the front desk.",
          "Entering the day's visits and services (or letting us know they're ready).",
        ],
      },
      {
        type: "p",
        text: "MYRI handles the rest inside your system:",
      },
      {
        type: "ul",
        items: [
          "Claim creation, scrubbing, and electronic submission.",
          "Payment and ERA posting to the patient ledger.",
          "Denial management and appeals.",
          "A/R follow-up with payers.",
          "Patient balance statements and follow-up.",
        ],
      },
      {
        type: "quote",
        text: "Everything we do happens in your software, so your records stay complete and you can see the work at any time.",
      },
      {
        type: "h2",
        text: "Security and control stay with you",
      },
      {
        type: "ul",
        items: [
          "Each MYRI team member uses an individual login. Passwords are never shared.",
          "Access is limited to the billing functions we need.",
          "Your data never leaves your system for another billing platform.",
          "You own the account. You can review, change, or remove our access at any time.",
        ],
      },
      {
        type: "h2",
        text: "Start with a free look at your billing",
      },
      {
        type: "p",
        text: "Our free 30-day billing review works with whatever system you use. Your team can send four standard reports with no login needed, or we can set up read-only access together on a short call. You'll see where revenue is getting stuck, with no cost, no obligation, and no software change.",
      },
    ],
    faqs: [
      {
        q: "Do I have to change my EHR to outsource chiropractic billing to MYRI?",
        a: "No. MYRI works inside the EHR and practice management software you already use, including ChiroTouch, Jane App, ECLIPSE, Genesis, ChiroFusion, DrChrono, and Tebra (formerly Kareo).",
      },
      {
        q: "How does MYRI access my system?",
        a: "After a HIPAA Business Associate Agreement is signed, your office creates a separate MYRI user with billing permissions, usually during a short screen-share. MYRI never uses an existing staff member's login.",
      },
      {
        q: "What if my software isn't on your list?",
        a: "If your system allows a separate user with billing permissions and can export standard reports, MYRI can usually work in it. Ask before you commit and we'll confirm.",
      },
      {
        q: "Can I remove MYRI's access?",
        a: "Yes. You own your software account and can review, change, or remove MYRI's access at any time.",
      },
    ],
  },
  {
    slug: "medicare-chiropractic-compliance-abn-maintenance-care",
    title: "Medicare Chiropractic Compliance: ABNs, Maintenance Care & the GA, GZ, GY Modifiers",
    excerpt:
      "What Medicare actually covers for chiropractors, when care becomes maintenance, how to use the ABN correctly, and which modifier (GA, GZ, GY, or GX) belongs on the claim.",
    date: "2026-11-04",
    readTime: "8 min read",
    metaTitle:
      "Medicare Chiropractic Compliance: ABNs & GA/GZ/GY | MYRI",
    metaDescription:
      "Medicare chiropractic compliance in plain language: covered vs. excluded services, maintenance care, the 2026 ABN form, and the GA, GZ, and GY modifiers.",
    body: [
      {
        type: "p",
        text: "Medicare chiropractic compliance comes down to three things: billing Medicare only for what it covers, knowing when care has become maintenance, and documenting every visit so it holds up to review. Medicare Part B pays for one chiropractic service, manual manipulation of the spine to correct a subluxation (CPT 98940–98942). Everything else follows from that narrow rule: which modifier goes on the claim, when the patient signs an Advance Beneficiary Notice (ABN), and who pays if the claim is denied.",
      },
      {
        type: "plink",
        text: "If you need a refresher on the codes themselves and the AT modifier, start with",
        href: "/blog/chiropractic-cpt-codes-explained",
        linkText: "chiropractic CPT codes explained",
        after: ". This guide picks up where that one leaves off: what happens when a service isn't covered.",
      },
      {
        type: "h2",
        text: "Why Medicare chiropractic claims get so much scrutiny",
      },
      {
        type: "p",
        text: "Chiropractic consistently has one of the highest improper payment rates in Medicare Part B. In CMS's 2025 reporting period, the improper payment rate for chiropractic services was 30.4%, about $144 million. Insufficient documentation caused 89.5% of those errors and missing documentation another 6%. Medical necessity accounted for 3% and coding errors for 1.5%.",
      },
      {
        type: "p",
        text: "In other words, most practices aren't billing for care they didn't provide. Their notes simply don't prove the care met Medicare's rules. That's fixable, and it's why compliance is mostly a documentation and workflow problem, not a coding problem.",
      },
      {
        type: "h2",
        text: "Covered vs. excluded: what Medicare will and won't pay",
      },
      {
        type: "ul",
        items: [
          "Covered: spinal manipulation (98940, 98941, 98942) to correct a documented subluxation, when it's active or corrective treatment.",
          "Not covered as medically necessary: the same spinal manipulation once it becomes maintenance therapy.",
          "Statutorily excluded (never a Medicare benefit when performed by a chiropractor): exams, X-rays, therapies and modalities, and extraspinal manipulation (98943).",
        ],
      },
      {
        type: "p",
        text: "The difference between the last two matters. Maintenance care is denied because it's not reasonable and necessary. Excluded services are denied because the law doesn't cover them at all. Each one uses different modifiers and different paperwork.",
      },
      {
        type: "h2",
        text: "When active treatment becomes maintenance care",
      },
      {
        type: "p",
        text: "Medicare considers care maintenance once further clinical improvement can't reasonably be expected and treatment becomes supportive rather than corrective. That includes care meant to prevent deterioration of a chronic condition or to keep a patient feeling well.",
      },
      {
        type: "p",
        text: "The switch usually happens quietly. A patient reaches their goals, keeps coming in, and the claims keep going out with the AT modifier. On review, the notes show no new functional gains, and every one of those visits can be recouped. The fix is to re-evaluate against the treatment plan's goals at set intervals. When progress plateaus, document that the patient has reached maximum therapeutic improvement. Then move them to maintenance with a signed ABN before the next visit.",
      },
      {
        type: "quote",
        text: "The AT modifier is a claim you're making about the patient's progress. If the note can't back it up, the payment can be taken back.",
      },
      {
        type: "h2",
        text: "The ABN: what it does and how to use it correctly",
      },
      {
        type: "p",
        text: "The Advance Beneficiary Notice of Noncoverage (form CMS-R-131) tells a Medicare patient, before the service, that Medicare probably won't pay and that they may be responsible. A properly delivered ABN shifts financial liability to the patient. Without one, the practice usually can't collect.",
      },
      {
        type: "ul",
        items: [
          "Use the current form. CMS updated the ABN in 2026. An expired version is invalid for dates of service on or after May 12, 2026, so check that your office isn't printing an old copy.",
          "Get it signed before the service, not at checkout or after a denial.",
          "Make it specific. Name the service, give the reason you expect Medicare to deny it, and estimate the cost.",
          "One ABN can cover repeated maintenance visits for up to one year, as long as it describes the service and frequency. Issue a new one if the care changes or the year runs out.",
          "Don't have every Medicare patient sign one routinely. Blanket ABNs signed without a specific reason to expect denial are not valid.",
          "Keep a copy with the patient's records and give the patient a copy.",
        ],
      },
      {
        type: "h2",
        text: "GA, GZ, GY and GX: which modifier goes on the claim",
      },
      {
        type: "ul",
        items: [
          "AT: active, corrective spinal manipulation that Medicare is expected to pay.",
          "GA: you expect Medicare to deny the service as not medically necessary (for example, maintenance manipulation), and a valid ABN is on file. The patient can be billed.",
          "GZ: you expect a medical-necessity denial, but no ABN was signed. The practice usually absorbs the cost, so treat GZ as a warning sign in your workflow.",
          "GY: the service is statutorily excluded, such as an exam, X-ray, therapy, or 98943 performed by a chiropractor. Claims for these are optional, but many patients want one submitted so a secondary insurer will consider it.",
          "GX: you gave a voluntary ABN for an excluded service. It's typically billed together with GY.",
        ],
      },
      {
        type: "p",
        text: "Covered and non-covered services can go on the same claim, each with its own modifier. The most common mistake is mixing up GA and GY: GY is for services Medicare never covers, while GA is for covered services expected to be denied in this situation.",
      },
      {
        type: "h2",
        text: "What auditors look for in the documentation",
      },
      {
        type: "p",
        text: "Since documentation drives almost all chiropractic improper payments, this is where compliance is won or lost. A reviewer will look for:",
      },
      {
        type: "ul",
        items: [
          "A primary diagnosis of subluxation that names the specific spinal level.",
          "A P.A.R.T. exam showing at least two of the four findings (pain or tenderness, asymmetry or misalignment, range-of-motion abnormality, tissue or tone changes), with one of them asymmetry or range of motion.",
          "If an X-ray is used instead, a date within 12 months before or 3 months after the start of treatment.",
          "A written treatment plan with the recommended level of care, specific goals, objective measures of progress, and the date of initiation.",
          "Visit notes that tie the patient's complaint to the treated level and record changes since the last visit.",
          "Periodic re-evaluations that show measurable improvement, or document when improvement has stopped.",
        ],
      },
      {
        type: "plink",
        text: "We spot-check these items in every review. See",
        href: "/blog/what-happens-during-a-chiropractic-billing-audit",
        linkText: "what happens during a chiropractic billing audit",
        after: " for the full checklist.",
      },
      {
        type: "h2",
        text: "A simple Medicare compliance routine for your office",
      },
      {
        type: "ul",
        items: [
          "At intake: confirm Medicare eligibility, complete the P.A.R.T. exam, and write the treatment plan with measurable goals.",
          "Before excluded services: offer a voluntary ABN so the patient knows what they'll pay.",
          "At each re-evaluation: compare progress to the plan's goals and decide whether care is still active.",
          "At the switch to maintenance: have the patient sign a current ABN before the next visit, then bill with GA instead of AT.",
          "Every month: review claims for missing modifiers, GZ use, and AT claims on patients who have been in care for a long time.",
        ],
      },
      {
        type: "h2",
        text: "Get a second set of eyes on your Medicare claims",
      },
      {
        type: "p",
        text: "MYRI works only with chiropractic practices, so Medicare's chiropractic rules are part of our everyday work. Our free 30-day billing review checks your recent Medicare claims for modifier use, ABN gaps, and documentation that wouldn't hold up to review, and shows you what to fix before an auditor finds it. No cost, no obligation.",
      },
    ],
    faqs: [
      {
        q: "What chiropractic services does Medicare cover?",
        a: "Medicare Part B covers manual manipulation of the spine to correct a subluxation, billed as CPT 98940, 98941, or 98942, when the care is active or corrective. Exams, X-rays, therapies, and extraspinal manipulation (98943) performed by a chiropractor are statutorily excluded.",
      },
      {
        q: "When does a chiropractor need an ABN?",
        a: "When you expect Medicare to deny a covered service as not medically necessary, most often when spinal manipulation has become maintenance care. The patient must sign the current ABN form (CMS-R-131) before the service for the practice to bill them. ABNs for excluded services are voluntary but help set expectations.",
      },
      {
        q: "What's the difference between the GA and GY modifiers?",
        a: "GA means a covered service is expected to be denied as not medically necessary and a signed ABN is on file. GY means the service is statutorily excluded and is never a Medicare benefit, such as an exam or X-ray performed by a chiropractor.",
      },
      {
        q: "Can one ABN cover multiple maintenance visits?",
        a: "Yes. A single ABN can cover the same repeated service for up to one year if it describes the service and frequency. A new ABN is needed if the care changes or the year ends.",
      },
      {
        q: "Why are chiropractic Medicare claims audited so often?",
        a: "Chiropractic has one of the highest improper payment rates in Medicare Part B, 30.4% in CMS's 2025 reporting period, and 95.5% of those errors came from insufficient or missing documentation. That puts chiropractic claims high on reviewers' lists.",
      },
    ],
  },
  {
    slug: "patient-billing-statements-patients-understand",
    title: "Patient Billing Statements Your Patients Actually Understand",
    excerpt:
      "Why chiropractic patients get confused by their bills, what a clear patient statement includes, and how outsourcing patient billing takes billing calls off your front desk.",
    date: "2026-10-26",
    readTime: "6 min read",
    metaTitle:
      "Chiropractic Patient Statements Patients Understand | MYRI",
    metaDescription:
      "How clear chiropractic patient statements, responsive billing support, and payment plans create a better patient experience and fewer billing calls.",
    body: [
      {
        type: "p",
        text: "A patient billing statement patients understand shows, in plain language, what was billed, what insurance paid, and exactly what the patient owes — calculated only after insurance has processed the claim. Pair that clear statement with responsive follow-up and a simple way to set up a payment plan, and patients pay with fewer questions while your front desk stops fielding billing calls. Here's what that looks like in a chiropractic practice.",
      },
      {
        type: "h2",
        text: "Why patients get confused by their bills",
      },
      {
        type: "p",
        text: "Most patient billing confusion has nothing to do with the care. It comes from the statement itself, and from the timing around it:",
      },
      {
        type: "ul",
        items: [
          "The balance arrives before insurance has finished processing, so the number changes later.",
          "The statement lists codes and adjustments without explaining what the patient is actually responsible for.",
          "Copays, deductibles, and coinsurance are lumped together with no breakdown.",
          "There's no clear way to ask a question except calling the front desk.",
          "Paying over time isn't offered, so a larger balance simply goes unpaid.",
        ],
      },
      {
        type: "p",
        text: "Every one of these turns into a phone call, a delayed payment, or a frustrated patient — and often all three.",
      },
      {
        type: "h2",
        text: "What a clear chiropractic patient statement includes",
      },
      {
        type: "p",
        text: "A statement that patients understand on the first read has a few things in common:",
      },
      {
        type: "ul",
        items: [
          "Patient responsibility calculated after insurance adjudication — so the balance is accurate and doesn't change after the patient pays.",
          "A clear breakdown of the visit, what was billed, what insurance paid, and what remains.",
          "Professional, HIPAA-compliant formatting that looks like it came from a well-run practice.",
          "One obvious amount due and one obvious way to pay.",
          "Who to contact with questions — so the question doesn't land on your front desk by default.",
        ],
      },
      {
        type: "quote",
        text: "A confusing bill doesn't just delay payment — it makes a patient question the whole experience. A clear one quietly tells them your practice has its act together.",
      },
      {
        type: "h2",
        text: "How responsive follow-up keeps balances moving",
      },
      {
        type: "p",
        text: "Sending a statement is only the first step. Balances get paid when someone follows up consistently and respectfully: follow-up calls and written notices when a balance goes unpaid, and payment plans for patients who need to pay over time — coordinated and tracked so nothing falls through the cracks. Patients who get a prompt, clear answer to a billing question are far more likely to pay than patients who leave a voicemail and wait.",
      },
      {
        type: "plink",
        text: "Balances climb at the start of the year, when deductibles start over. See how to prepare for",
        href: "/blog/january-deductible-reset-chiropractic-cash-flow",
        linkText: "the January deductible reset",
        after: ".",
      },
      {
        type: "h2",
        text: "Why your front desk shouldn't be handling billing calls",
      },
      {
        type: "p",
        text: "Your front desk is there to check patients in, schedule visits, and make people feel welcome. Every billing call they take pulls them away from the patient standing in front of them. Explaining an explanation of benefits, recalculating a balance, or negotiating a payment plan is specialized work, and it rarely gets done well between check-ins. When patient billing is handled for you, your team stays focused on care and your patients still get real answers.",
      },
      {
        type: "h2",
        text: "What a professional patient billing experience looks like with MYRI",
      },
      {
        type: "p",
        text: "MYRI provides clear, compliant patient billing for chiropractic practices, including:",
      },
      {
        type: "ul",
        items: [
          "Professional patient billing statements with HIPAA-compliant formatting.",
          "Patient responsibility calculation after insurance adjudication.",
          "Patient balance follow-up calls and written notices.",
          "Payment plan coordination and tracking.",
        ],
      },
      {
        type: "p",
        text: "It's the same chiropractic-only focus we bring to claims, coding, and denials — applied to the part of billing your patients actually see.",
      },
      {
        type: "plink",
        text: "Patient balances are one of the areas we review in a full audit — see",
        href: "/blog/what-happens-during-a-chiropractic-billing-audit",
        linkText: "what actually happens during a chiropractic billing audit",
        after: ".",
      },
      {
        type: "h2",
        text: "See where your patient billing stands",
      },
      {
        type: "p",
        text: "If patient balances are piling up or your front desk is spending its day on billing calls, our free 30-day billing review will show you where things stand — including your patient responsibility balances. No cost, no obligation.",
      },
    ],
    faqs: [
      {
        q: "What should a chiropractic patient billing statement include?",
        a: "A clear breakdown of what was billed, what insurance paid, and what the patient owes, with patient responsibility calculated after insurance adjudication. It should use professional, HIPAA-compliant formatting and show one clear amount due, how to pay, and who to contact with questions.",
      },
      {
        q: "Why should patient balances be calculated after insurance processes the claim?",
        a: "Because the patient's share depends on what insurance actually pays. Billing the patient before adjudication often means the balance changes later, which leads to confusion, refunds, or a second bill.",
      },
      {
        q: "Does MYRI handle patient balance follow-up?",
        a: "Yes. MYRI's patient billing service includes balance follow-up calls and written notices, plus payment plan coordination and tracking.",
      },
      {
        q: "How does outsourcing patient billing help the front desk?",
        a: "Billing questions, balance follow-up, and payment plans are handled for you, so your front desk can stay focused on checking in, scheduling, and caring for patients instead of taking billing calls.",
      },
    ],
  },
  {
    slug: "chiropractic-credentialing-new-providers",
    title: "New Provider? How to Get Paneled — and Paid — Sooner",
    excerpt:
      "What chiropractic credentialing and payer enrollment actually involve, why new providers get stuck waiting months to see insured patients, and how to shorten the gap between hiring and getting paid.",
    date: "2026-09-15",
    readTime: "6 min read",
    metaTitle:
      "New Chiropractor? Get Paneled and Paid Sooner | MYRI",
    metaDescription:
      "A plain-language guide to chiropractic credentialing for new providers: the steps, the common delays, and how to start seeing insured patients sooner.",
    body: [
      {
        type: "p",
        text: "A new chiropractic provider can't bill an insurance company until that payer has credentialed and enrolled them. Until then, every insured patient they see is a claim that can't be paid. Getting paneled sooner comes down to three things: starting early, submitting complete and accurate applications to every payer at once, and following up until each enrollment is active. Here's how the process works and where it usually slows down.",
      },
      {
        type: "h2",
        text: "What credentialing and payer enrollment actually mean",
      },
      {
        type: "p",
        text: "The two terms get used interchangeably, but they're separate steps. Credentialing is the payer verifying who the provider is: license, education, malpractice coverage, work history, and any sanctions. Enrollment (sometimes called contracting or getting paneled) is the payer adding the provider to its network, under the right practice and Tax ID, with an effective date. A provider isn't billable until both are done, and a gap in either one shows up later as denied claims.",
      },
      {
        type: "h2",
        text: "Why new providers get stuck waiting",
      },
      {
        type: "p",
        text: "Credentialing commonly takes several months per payer, and most of that time isn't the payer reviewing anything. It's the back-and-forth caused by avoidable problems:",
      },
      {
        type: "ul",
        items: [
          "Applications started late — often after the provider's first day instead of before it.",
          "Incomplete or outdated CAQH profiles, missing documents, or expired attestations.",
          "Mismatched information between the NPI record, the license, and the application.",
          "Individual and group NPIs not linked correctly to the practice's Tax ID.",
          "No one following up, so an application sits in a payer's queue waiting on a single missing item.",
          "Payers handled one at a time instead of in parallel.",
        ],
      },
      {
        type: "p",
        text: "Each of these adds weeks. Stack a few together and a new associate can spend their first months seeing only cash patients — or seeing insured patients whose claims can't be submitted.",
      },
      {
        type: "quote",
        text: "The paperwork doesn't feel urgent until a new provider is on payroll and their insured patients are on the schedule. By then, every week of delay is revenue the practice can't collect.",
      },
      {
        type: "h2",
        text: "The steps to get a chiropractic provider paneled",
      },
      {
        type: "ul",
        items: [
          "Confirm the provider's individual NPI and the practice's group NPI, and make sure the NPI records are current.",
          "Build or update the provider's CAQH profile and keep it attested, since most commercial payers pull from it.",
          "Gather licensing, malpractice, DEA (if applicable), education, and work history documents in one place.",
          "Submit Medicare enrollment through PECOS, plus Medicaid and each commercial payer's application — at the same time, not one after another.",
          "Link the provider to the group so claims are paid to the practice under the correct Tax ID.",
          "Track each application and follow up with every payer until enrollment is confirmed with an effective date.",
          "Set reminders for re-credentialing and revalidation so an active provider doesn't lapse later.",
        ],
      },
      {
        type: "h2",
        text: "How to start seeing insured patients sooner",
      },
      {
        type: "p",
        text: "The single biggest factor is timing. Start credentialing as soon as a provider is hired — ideally well before their start date — so enrollments are moving while onboarding happens. Submit clean, complete applications the first time, because a rejected or pended application often restarts the clock. And follow up on a schedule: applications that get regular status checks move faster than ones that are submitted and forgotten.",
      },
      {
        type: "p",
        text: "It's also worth knowing each payer's rules on effective dates. Medicare, for example, allows limited retroactive billing tied to when the enrollment application was filed, which is one more reason to file early. Commercial payers vary, so don't schedule insured patients with a new provider until you've confirmed their effective date with that payer.",
      },
      {
        type: "h2",
        text: "Why credentialing gaps cause \"silent\" denials later",
      },
      {
        type: "p",
        text: "Credentialing problems don't stop once a provider is paneled. A lapsed re-credentialing, a missed revalidation, or a provider who was never linked to the right group location will cause claims to deny even when the coding and documentation are perfect. Those denials are easy to miss because nothing looks wrong with the claim itself. Ongoing monitoring is what keeps a provider billable year after year.",
      },
      {
        type: "plink",
        text: "Credentialing is one of the eleven areas we check in a full review — see",
        href: "/blog/what-happens-during-a-chiropractic-billing-audit",
        linkText: "what actually happens during a chiropractic billing audit",
        after: ".",
      },
      {
        type: "h2",
        text: "How MYRI handles credentialing for chiropractic practices",
      },
      {
        type: "p",
        text: "MYRI's credentialing specialists manage the entire enrollment process so the paperwork doesn't become your bottleneck:",
      },
      {
        type: "ul",
        items: [
          "Credentialing with Medicare, Medicaid, BlueCross, Aetna, Cigna, United, and Florida commercial payers.",
          "Initial enrollment and re-credentialing management.",
          "Group and individual NPI enrollment.",
          "Credentialing status monitoring and follow-up with every payer.",
        ],
      },
      {
        type: "p",
        text: "Because credentialing sits alongside your claims and denial management, we catch enrollment issues before they turn into denied claims — not after.",
      },
      {
        type: "h2",
        text: "Bringing on a new provider? Call us now",
      },
      {
        type: "p",
        text: "If you're hiring a new chiropractor or adding a location, the best time to start credentialing is now. Call MYRI at (321) 414-1896 and we'll map out every payer enrollment your provider needs and get the applications moving.",
      },
    ],
    faqs: [
      {
        q: "How long does chiropractic credentialing take?",
        a: "It varies by payer, but credentialing commonly takes several months per payer. Starting before the provider's start date, submitting complete applications, and following up regularly are the most reliable ways to shorten it.",
      },
      {
        q: "What's the difference between credentialing and payer enrollment?",
        a: "Credentialing is the payer verifying the provider's qualifications, such as license, education, malpractice coverage, and history. Enrollment is the payer adding the provider to its network under the practice's Tax ID with an effective date. A provider needs both before claims can be paid.",
      },
      {
        q: "Can a new provider see insured patients before credentialing is finished?",
        a: "They can see patients, but claims to a payer that hasn't enrolled the provider will typically deny. Some payers, including Medicare, allow limited retroactive billing based on when the application was filed, while commercial payers vary — so confirm each payer's effective date before scheduling insured patients.",
      },
      {
        q: "Does MYRI handle re-credentialing?",
        a: "Yes. MYRI manages initial enrollment and re-credentialing, plus ongoing status monitoring, so active providers don't lapse with a payer and start generating denials.",
      },
    ],
  },
  {
    slug: "what-happens-during-a-chiropractic-billing-audit",
    title: "What Actually Happens During a Chiropractic Billing Audit",
    excerpt:
      "A step-by-step look inside a real chiropractic billing audit — the eleven areas we examine, the benchmarks we measure against, and how the process finds revenue your practice is losing.",
    date: "2026-08-27",
    readTime: "8 min read",
    metaTitle:
      "What Happens in a Chiropractic Billing Audit | MYRI",
    metaDescription:
      "A step-by-step walkthrough of a chiropractic billing audit: the benchmarks measured and the 11 areas reviewed, from denials and A/R to AT-modifier use.",
    body: [
      {
        type: "p",
        text: "A chiropractic billing audit is a structured review of your practice's claims and revenue cycle that finds where money is being lost \u2014 denials that were never appealed, claims that were never billed, payments below the contracted rate, and compliance gaps that quietly trigger denials. A real audit isn't a sales pitch dressed up as a report; it's a section-by-section examination measured against specific benchmarks. Here's exactly what happens during one, start to finish.",
      },
      {
        type: "h2",
        text: "It starts with a performance snapshot",
      },
      {
        type: "p",
        text: "Before looking at individual claims, the audit establishes where your practice stands against four core benchmarks. These numbers frame everything that follows:",
      },
      {
        type: "ul",
        items: [
          "Clean claim rate \u2014 the percentage of claims accepted on first submission without rework. Target: above 95%.",
          "Denial rate \u2014 the percentage of claims denied by payers. Target: below 5%.",
          "Days in A/R \u2014 the average time claims take to get paid. Target: under 35 days.",
          "Net collection rate \u2014 how much of the collectible revenue you actually collect. Target: above 96%.",
        ],
      },
      {
        type: "p",
        text: "If your practice doesn't know these four numbers off the top of its head, that's the first finding. You can't fix what you aren't measuring.",
      },
      {
        type: "h2",
        text: "The eleven areas a full audit examines",
      },
      {
        type: "p",
        text: "From there, the audit works through each part of the revenue cycle. Each section surfaces a different kind of revenue leak:",
      },
      {
        type: "ul",
        items: [
          "1. Claim denials \u2014 every denied claim reviewed for whether it should be appealed, corrected, or written off, with the root cause identified so it stops recurring.",
          "2. Claim rejections \u2014 front-end and clearinghouse rejections that never even reached the payer. These are invisible on most reports because they were never officially 'denied.'",
          "3. Claims waiting to be billed \u2014 rendered services sitting unbilled in a charge-entry backlog. Care you've delivered but never submitted.",
          "4. Authorizations \u2014 active, expiring, and expired authorizations, plus visit utilization, so treatment isn't rendered against an auth that's already used up.",
          "5. Accounts receivable (A/R) \u2014 aging broken down by payer to find concentration risk and the claims most at risk of aging out.",
          "6. Underpayments / payment variance \u2014 claims paid below the contracted rate. This is recoverable revenue almost no one checks for.",
          "7. Patient responsibility / self-pay balances \u2014 copays, deductibles, and post-insurance balances, tracked separately from payer A/R.",
          "8. Credentialing & payer enrollment \u2014 lapsed or pending provider enrollments, a leading cause of 'silent' denials where claims fail simply because the provider isn't active with the payer.",
          "9. AT modifier & medical-necessity compliance \u2014 a spot-check of CMT claims (98940\u201398943) for the AT modifier, PART documentation, and medical-necessity support \u2014 the exact things that trigger Medicare audits.",
          "10. Appeals tracker \u2014 the status, level, deadline, and recovered dollars of every active appeal, so nothing lapses past its filing window.",
          "11. Findings & recommendations \u2014 the risk patterns, revenue-leak areas, and specific corrective actions pulled together into a plan you can act on.",
        ],
      },
      {
        type: "quote",
        text: "Most practices are surprised by how much of the leak is invisible \u2014 not denied claims they can see, but rejections that never reached the payer, underpayments no one checks, and services that were delivered and never billed at all.",
      },
      {
        type: "h2",
        text: "Why the AT-modifier and credentialing checks matter most",
      },
      {
        type: "p",
        text: "Two sections above are worth singling out because they cause losses that are almost impossible to spot from inside a busy practice. Credentialing gaps produce silent denials \u2014 the claim isn't wrong, the provider just isn't active with that payer, so it fails without an obvious reason. And AT-modifier and medical-necessity gaps are the single biggest source of Medicare audit exposure in chiropractic, because Medicare only covers active, corrective treatment and requires the AT modifier plus supporting documentation on every manipulation claim. An audit catches both before they become a pattern.",
      },
      {
        type: "plink",
        text: "These compliance gaps are also a top denial cause \u2014 see",
        href: "/blog/why-chiropractic-claims-get-denied",
        linkText: "why chiropractic claims get denied",
        after: ", and the coding specifics in our guide to chiropractic CPT codes.",
      },
      {
        type: "h2",
        text: "What you walk away with",
      },
      {
        type: "p",
        text: "The output isn't a vague 'you could be doing better.' It's a written report showing where your four benchmark numbers actually land, which specific claims and patterns are costing you money, the root cause of each, and a prioritized list of corrective actions \u2014 high-risk areas like denials, A/R, and authorizations flagged for monthly attention, with a full audit recommended quarterly.",
      },
      {
        type: "h2",
        text: "How to get one \u2014 free",
      },
      {
        type: "p",
        text: "MYRI runs this exact audit on your last 30 days of claims at no cost and no obligation. You get the written findings whether or not you ever work with us \u2014 the point is to show you what's recoverable before you decide anything. Because chiropractic is the only specialty we work in, the audit checks the things that actually matter for DC practices: region-based CPT coding, the AT modifier, PIP and personal-injury billing, and Medicare medical-necessity rules.",
      },
    ],
  },
  {
    slug: "chiropractic-cpt-codes-explained",
    title: "Chiropractic CPT Codes Explained: 98940, 98941 & 98942",
    excerpt:
      "A plain-language guide to the chiropractic CPT codes that actually get paid — what 98940 through 98942 mean, the therapy and E&M codes billed alongside them, and the modifiers that make or break a claim.",
    date: "2026-08-24",
    updated: "2026-12-28",
    readTime: "7 min read",
    metaTitle:
      "Chiropractic CPT Codes 98940, 98941 & 98942 | MYRI",
    metaDescription:
      "What chiropractic CPT codes 98940, 98941, and 98942 mean, how spinal regions set the code, and the modifiers (AT, 59, 25) that decide if a claim is paid.",
    body: [
      {
        type: "p",
        text: "The core chiropractic CPT codes are 98940, 98941, and 98942 \u2014 they cover chiropractic manipulative treatment (CMT) of the spine, and which one you bill depends on how many spinal regions were treated. Getting the code and its supporting modifiers right is the single biggest factor in whether a chiropractic claim gets paid on the first pass or bounces back as a denial. Here's what each code means and how they work together.",
      },
      {
        type: "h2",
        text: "What are CPT codes 98940, 98941 and 98942?",
      },
      {
        type: "p",
        text: "These three codes describe spinal CMT by the number of regions treated. The five spinal regions are cervical, thoracic, lumbar, sacral, and pelvic.",
      },
      {
        type: "ul",
        items: [
          "98940 \u2014 CMT of 1 to 2 spinal regions.",
          "98941 \u2014 CMT of 3 to 4 spinal regions.",
          "98942 \u2014 CMT of all 5 spinal regions.",
          "98943 \u2014 CMT of extraspinal regions (head, extremities, ribs, abdomen). Note: 98943 is not covered by Medicare.",
        ],
      },
      {
        type: "p",
        text: "The documentation has to support the number of regions billed. Billing 98942 (all five regions) routinely without notes that justify treating all five is one of the fastest ways to trigger an audit.",
      },
      {
        type: "plink",
        text: "Your diagnosis codes have to support the same region count. See our guide to",
        href: "/blog/chiropractic-icd-10-codes",
        linkText: "common chiropractic ICD-10 codes",
        after: ".",
      },
      {
        type: "h2",
        text: "The therapy and exam codes billed alongside manipulation",
      },
      {
        type: "p",
        text: "Most chiropractic visits involve more than manipulation, and those services have their own codes. Common ones include:",
      },
      {
        type: "ul",
        items: [
          "97012 \u2014 mechanical traction.",
          "97014 / G0283 \u2014 electrical stimulation, unattended.",
          "97110 \u2014 therapeutic exercise.",
          "97140 \u2014 manual therapy techniques.",
          "97530 \u2014 therapeutic activities.",
          "99202\u201399215 \u2014 evaluation and management (E&M) office visits.",
        ],
      },
      {
        type: "h2",
        text: "The modifiers that make or break the claim",
      },
      {
        type: "p",
        text: "Correct codes still get denied without the right modifiers \u2014 modifier use matters as much as code selection in chiropractic billing.",
      },
      {
        type: "ul",
        items: [
          "AT (Acute Treatment) \u2014 Medicare requires this on manipulation claims to signal active, corrective treatment. Without it, Medicare denies the claim as maintenance care.",
          "Modifier 59 or an X-modifier \u2014 often required when manipulation and a therapy service are billed on the same date, to clear NCCI edits that would otherwise bundle them.",
          "Modifier 25 \u2014 used when a separately identifiable E&M service is performed on the same day as manipulation. Leave it off and the exam gets bundled into the adjustment and paid at zero.",
        ],
      },
      {
        type: "quote",
        text: "In chiropractic billing, the code tells the payer what you did \u2014 the modifier tells them why it should be paid separately. Get the modifier wrong and even a correctly coded claim comes back denied.",
      },
      {
        type: "h2",
        text: "When do chiropractors need the GP modifier?",
      },
      {
        type: "p",
        text: "Add GP to physical medicine codes, such as 97012, 97110, 97140 and G0283, when the payer requires it. GP tells the payer the service was part of a physical therapy plan of care. It does not go on the adjustment codes 98940 to 98942.",
      },
      {
        type: "ul",
        items: [
          "UnitedHealthcare and the VA: GP is required on physical medicine codes. Leaving it off is a common cause of denials.",
          "Medicare: these codes are not covered when a chiropractor provides them. If you bill them to get a denial for a secondary plan, use GP together with GY.",
          "Other plans: rules differ, so check the payer policy before adding it to every claim.",
          "More than one modifier: 97140 billed on the same day as an adjustment may need GP and also 59 or XS. The notes must show it was done in a separate region."
        ],
      },
      {
        type: "h2",
        text: "Why chiropractic coding is a specialty of its own",
      },
      {
        type: "p",
        text: "A general medical biller can process a claim, but chiropractic coding has rules that generalists routinely miss: the region-count logic behind 98940\u201398942, Medicare's AT-modifier and maintenance-care restrictions, the NCCI edits between manipulation and therapy, and the E&M bundling rules. Each of these is a common denial trigger, and each is avoidable when someone who works in chiropractic every day handles the coding. That specialization is the difference between a 97% first-pass approval rate and a stack of preventable denials.",
      },
      {
        type: "plink",
        text: "When coding does go wrong, the result is usually a denial \u2014 see",
        href: "/blog/why-chiropractic-claims-get-denied",
        linkText: "why chiropractic claims get denied",
        after: ", and the coding questions in our chiropractic billing FAQ.",
      },
      {
        type: "h2",
        text: "Get your coding checked \u2014 free",
      },
      {
        type: "p",
        text: "If you're not certain your practice is coding 98940\u201398942 correctly, applying the right modifiers, or capturing every billable service, our free 30-day billing review will tell you. We check CPT and modifier accuracy across your recent claims and show you exactly where coding is costing you money \u2014 no cost, no obligation.",
      },
    ],
  },
  {
    slug: "72-hour-denial-appeals",
    title: "We Don't Write Off Denials: Inside Our 72-Hour Appeal Process",
    excerpt:
      "Most billing companies quietly write off denied claims. We treat every denial as recoverable revenue — investigated, corrected, and appealed within 72 hours. Here's how that process works.",
    date: "2026-08-21",
    readTime: "6 min read",
    metaTitle:
      "Our 72-Hour Chiropractic Denial Appeal Process | MYRI",
    metaDescription:
      "How MYRI handles chiropractic claim denials: every rejection investigated, corrected, and formally appealed within 72 hours.",
    body: [
      {
        type: "p",
        text: "Here's something most practices never find out about their billing: a large share of denied claims are simply written off. Not because they couldn't be won — because chasing them takes time, and whoever handles billing is already stretched thin. The denial gets marked as a loss, the revenue quietly disappears, and nobody ever knows how much money walked out the door. At MYRI, we do the opposite. Every denial is treated as recoverable revenue until proven otherwise — and the clock starts the moment a claim is rejected.",
      },
      {
        type: "h2",
        text: "Why denials get written off (and why that's expensive)",
      },
      {
        type: "p",
        text: "A denied claim isn't a dead claim. It's revenue you already earned, sitting in a payer's system, waiting for someone to act. But acting takes work: figuring out why it was denied, correcting the issue, gathering documentation, and filing a formal appeal within the payer's deadline. In a busy practice where one person handles billing between a dozen other tasks, that work rarely happens fast enough — and denials pile up until they age out. Across a year of claims, quietly written-off denials often add up to tens of thousands of dollars in lost, recoverable revenue.",
      },
      {
        type: "quote",
        text: "Most billing companies write off denials. We don't. Every rejection is investigated, corrected, and formally appealed — because a denial is the start of a process, not the end of a claim.",
      },
      {
        type: "h2",
        text: "The 72-hour rule",
      },
      {
        type: "p",
        text: "Speed matters with denials, for two reasons. First, payers have appeal deadlines — wait too long and the window closes permanently. Second, the longer a denial sits, the colder the trail: documentation is harder to gather, and the claim slips further down the priority list. That's why we work denials on a 72-hour standard. Within three days of a rejection, every denial is investigated, categorized, and either corrected and resubmitted or formally appealed. Nothing sits. Nothing ages out unnoticed.",
      },
      {
        type: "h2",
        text: "What actually happens to a denied claim",
      },
      {
        type: "p",
        text: "When a claim is denied, here's the process it goes through:",
      },
      {
        type: "ul",
        items: [
          "Identified fast — denials are caught within a day, not discovered weeks later during a month-end review.",
          "Investigated — we determine the real reason for the denial, not just the generic code the payer attached to it.",
          "Categorized — is this a simple correction, a documentation issue, or a true medical-necessity dispute? Each path is handled differently.",
          "Corrected and resubmitted, or formally appealed — with the specific documentation that supports the care provided.",
          "Tracked through to final payment — so nothing disappears back into the payer's system unwatched.",
          "Pattern-checked — if the same denial keeps recurring, we fix the upstream cause so it stops happening at all.",
        ],
      },
      {
        type: "h2",
        text: "The result: an average 28% drop in denial rates",
      },
      {
        type: "p",
        text: "When denials are worked consistently and fast — and when recurring causes get fixed rather than just re-filed — denial rates fall. Practices that switch to MYRI see an average 28% reduction in their denial rates. That's not from a single trick; it's the compounding result of catching denials early, appealing the winnable ones, and eliminating the patterns that generate denials in the first place.",
      },
      {
        type: "h2",
        text: "Why chiropractic-specific matters here",
      },
      {
        type: "p",
        text: "Denial management is where a general billing company most often falls short with chiropractic claims. Medicare's spinal-manipulation coverage rules, the AT modifier, medical-necessity documentation standards, and the state-by-state quirks of personal injury and PIP claims are all specialized knowledge. A biller who works across every specialty frequently doesn't have the depth to win these appeals — so they write them off. Because chiropractic is the only specialty we work in, we know which denials are worth fighting and exactly how to win them.",
      },
      {
        type: "plink",
        text: "For the underlying causes behind most rejections, see our guide on",
        href: "/blog/why-chiropractic-claims-get-denied",
        linkText: "why chiropractic claims get denied",
        after: ", or browse the common questions in our chiropractic billing FAQ.",
      },
      {
        type: "h2",
        text: "Find out what your denials are costing you",
      },
      {
        type: "p",
        text: "If you don't know your practice's denial rate — or what share of your denials actually get appealed — there's a good chance recoverable revenue is slipping away every month. Our free 30-day billing review shows you exactly what's being denied, why, and how much of it is winnable. No cost, no obligation. Sometimes the most valuable thing you can learn is how much money is sitting in denials you didn't know you could recover.",
      },
    ],
  },
  {
    slug: "why-chiropractic-claims-get-denied",
    title: "Why Chiropractic Claims Get Denied — and How to Recover the Revenue",
    excerpt:
      "The most common reasons chiropractic claims get denied, which denials are worth appealing, and how to stop losing revenue you've already earned.",
    date: "2026-08-19",
    updated: "2026-12-28",
    readTime: "8 min read",
    metaTitle:
      "Why Chiropractic Claims Get Denied (and Fixes) | MYRI",
    metaDescription:
      "The most common reasons chiropractic claims get denied, from medical necessity to modifiers, and a practical process to appeal and recover the revenue.",
    body: [
      {
        type: "p",
        text: "A denied claim isn't lost money — not yet. It's revenue you've already earned, sitting in a payer's system, waiting for someone to do something about it. The problem is that in most busy practices, nobody does. Denials pile up, age out, and quietly become write-offs. This guide covers why chiropractic claims get denied, which denials are worth fighting, and how to actually recover the revenue instead of surrendering it.",
      },
      {
        type: "h2",
        text: "What are the most common chiropractic claim denial reasons, and how do you fix them?",
      },
      {
        type: "p",
        text: "The most common chiropractic claim denials come from medical necessity, missing modifiers, coding mismatches, thin documentation, visit limits, eligibility problems and late filing. Here is what each one means and how to fix it:",
      },
      {
        type: "ul",
        items: [
          "Medical necessity: the payer decides the care wasn't medically necessary — the single most common chiropractic denial, especially with Medicare. Fix: appeal with the exam findings, treatment plan and measurable progress for that episode.",
          "Missing or incorrect modifiers: Medicare requires the AT modifier for active treatment; leave it off or use it wrong and the claim is denied. Fix: correct the modifier and resubmit, if the notes support active treatment.",
          "Coding errors: incorrect or mismatched CPT codes (98940–98942) and diagnosis codes that don't support the service billed. Fix: match the codes to the note, then send a corrected claim.",
          "Documentation gaps: notes that don't justify the treatment, missing treatment plans, or no documented measurable improvement. Fix: send the complete records you already have, and change the note template so the next visit is covered.",
          "Maxed-out visit limits: many plans cap chiropractic visits per year; claims past the limit are denied. Fix: check whether the plan allows more visits with authorization, and track the count before each visit.",
          "Eligibility and coverage issues: the patient's plan didn't cover chiropractic, or coverage lapsed — often catchable before the visit with verification. Fix: confirm the coverage dates, then bill the correct plan.",
          "Timely filing: the claim was submitted after the payer's deadline, usually a preventable loss. Fix: if you have proof the claim was accepted on time, send it with a reconsideration request.",
        ],
      },
      {
        type: "plink",
        text: "If the diagnosis is what got the claim denied, start with our guide to",
        href: "/blog/chiropractic-icd-10-codes",
        linkText: "chiropractic ICD-10 codes and pairing rules",
        after: ".",
      },
      {
        type: "h2",
        text: "Prevention beats appeal every time",
      },
      {
        type: "p",
        text: "The cheapest denial is the one that never happens. Most of the causes above are preventable before the claim ever goes out: verifying eligibility and benefits before the visit, confirming visit limits, applying the correct modifiers, and making sure documentation actually supports medical necessity. A clean claim that gets approved on the first pass costs nothing to chase — which is why first-pass approval rate is one of the most important numbers in your practice.",
      },
      {
        type: "plink",
        text: "For the specifics on modifiers and coverage rules, see our",
        href: "/faq",
        linkText: "FAQ on the Medicare AT modifier and CPT codes 98940–98942",
        after: ".",
      },
      {
        type: "quote",
        text: "Every denial you prevent is worth more than two you successfully appeal — because appeals cost time, and time is the one thing a busy practice never has enough of.",
      },
      {
        type: "h2",
        text: "Which denials are worth appealing?",
      },
      {
        type: "p",
        text: "Not every denial is worth the same effort, but far more are appealable than most practices realize. Medical-necessity denials are frequently overturned when the documentation supporting the care is submitted correctly. Coding and modifier denials are often simple corrections and resubmissions. Even some visit-limit and coverage denials can be appealed with the right supporting information. The denials genuinely not worth appealing are usually the preventable ones — like timely-filing denials, where the deadline has simply passed. That's exactly why prevention matters so much.",
      },
      {
        type: "h2",
        text: "How to actually recover the revenue",
      },
      {
        type: "p",
        text: "Recovering denied revenue isn't complicated — it's just relentless. The practices that recover the most follow a consistent process:",
      },
      {
        type: "ul",
        items: [
          "Identify denials fast — ideally within 24 hours, not weeks later when the trail is cold.",
          "Categorize the denial reason so you know whether it's a correction, a documentation issue, or a true medical-necessity dispute.",
          "Correct and resubmit simple errors immediately.",
          "Build a proper appeal for medical-necessity denials, with the documentation that supports the care.",
          "Track everything through to final payment, so nothing disappears into the payer's system unwatched.",
          "Watch for patterns — if the same denial keeps happening, fix the upstream cause so it stops.",
        ],
      },
      {
        type: "p",
        text: "The last point matters most. A denial that keeps recurring isn't a series of accidents — it's a broken process. The practices that get ahead of denials treat every recurring denial as a signal to fix something upstream, not just a claim to re-file.",
      },
      {
        type: "h2",
        text: "Why chiropractic denials need a chiropractic specialist",
      },
      {
        type: "p",
        text: "Generic billing services often write off chiropractic denials because they don't understand them. Medicare's spinal-manipulation coverage rules, the modifier requirements, the documentation standards for medical necessity, and the state-by-state quirks of personal injury and PIP claims are all specialized knowledge. A biller who works across every specialty rarely has the depth to appeal these effectively — so they don't, and the revenue is lost. Chiropractic-specific billing exists precisely because these denials are recoverable when someone knows how.",
      },
      {
        type: "p",
        text: "At MYRI, denial management is core to what we do: every denial investigated, corrected, and appealed — not written off. Because chiropractic is the only specialty we work in, we know which denials are worth fighting and how to win them.",
      },
      {
        type: "plink",
        text: "We break down exactly how that works in our post on",
        href: "/blog/72-hour-denial-appeals",
        linkText: "our 72-hour denial appeal process",
        after: ".",
      },
      {
        type: "h2",
        text: "Find out what your denials are costing you",
      },
      {
        type: "p",
        text: "If denied claims are piling up in your practice, there's a good chance real revenue is slipping away every month. Our free 30-day billing review looks at exactly what's being denied, why, and how much of it is recoverable — no cost, no obligation. Sometimes the most valuable thing you can learn is how much money is sitting in denials you didn't know you could win back.",
      },
    ],
  },
  {
    slug: "true-cost-of-a-billing-mistake",
    title: "The True Cost of a Billing Mistake in a Chiropractic Practice",
    excerpt:
      "One denied claim doesn't feel like much. Multiplied across a year of claims, small billing mistakes become the single largest hidden cost in many practices — here's how to see what they're really costing you.",
    date: "2026-08-17",
    readTime: "7 min read",
    metaTitle:
      "The True Cost of a Chiropractic Billing Mistake | MYRI",
    metaDescription:
      "How unappealed denials, missed filing deadlines, and uncaught underpayments add up to real revenue loss for chiropractic practices, and how to measure it.",
    body: [
      {
        type: "p",
        text: "One denied claim doesn't feel like much. Neither does one adjustment coded to the wrong number of regions, or one claim that missed timely filing by a week. The problem is that billing mistakes are never one-offs — they're patterns, repeated across hundreds or thousands of claims a year. Do the multiplication and the \u2018small' errors become the single largest hidden cost in many chiropractic practices. Here's how to see what mistakes are really costing you.",
      },
      {
        type: "h2",
        text: "Mistake #1: The denial nobody appeals",
      },
      {
        type: "p",
        text: "A large share of denied claims are never appealed — not because they're unwinnable, but because nobody has time. Each unappealed denial is revenue you earned and then surrendered. One denial is a rounding error. A consistent unappealed-denial rate across a year of claims is often tens of thousands of dollars walking out the door, invisibly, because it never shows up as a bill — it just shows up as revenue that never arrived.",
      },
      {
        type: "quote",
        text: "Billing mistakes rarely announce themselves. They show up as revenue that simply never arrives — and that's exactly why they're so easy to miss.",
      },
      {
        type: "h2",
        text: "Mistake #2: The claim that missed timely filing",
      },
      {
        type: "p",
        text: "Every payer has a deadline to submit claims, and once it passes, the money is gone — permanently, with no appeal. A claim that sits in a work queue for weeks because the biller was buried can quietly cross that line. Unlike a denial, there's no second chance here. Timely-filing write-offs are pure, unrecoverable loss, and they happen most in practices where one overloaded person is doing billing between other duties.",
      },
      {
        type: "h2",
        text: "Mistake #3: The underpayment nobody caught",
      },
      {
        type: "p",
        text: "Payers don't always pay what they owe. Sometimes a claim is reimbursed below the contracted rate, and if nobody compares the payment against the contract, the underpayment is simply accepted. Individually these are small — a few dollars here and there. Across a full claim volume, systematically accepting underpayments can cost a practice a significant slice of its rightful revenue every year, and it's completely invisible unless someone is actively checking.",
      },
      {
        type: "h2",
        text: "Mistake #4: The service that never got billed",
      },
      {
        type: "p",
        text: "The most invisible loss of all is the service that was provided, documented, and then never billed — or billed without the modifier that would have gotten it paid separately. A missing modifier 25 that bundles an exam into an adjustment. A therapy performed but left off the claim. These aren't denials; they never even become claims. They're care you delivered for free without realizing it.",
      },
      {
        type: "h2",
        text: "How to measure what mistakes are costing you",
      },
      {
        type: "p",
        text: "You can't fix what you can't see. A few numbers reveal most of the leak:",
      },
      {
        type: "ul",
        items: [
          "Your denial rate — and, more importantly, what share of denials actually get appealed.",
          "Your clean claim rate — the percentage of claims paid on first submission without rework.",
          "Any timely-filing write-offs in the last year — these should be zero, and every one is a red flag.",
          "How your net collections compare to what your contracts say you should be paid.",
        ],
      },
      {
        type: "h2",
        text: "Why a chiropractic specialist catches what generalists miss",
      },
      {
        type: "p",
        text: "The reason these mistakes persist is usually time and specialization, not effort. A front-desk biller juggling patients can't chase every denial, verify every payment against contract, and catch every missing modifier. And a general biller unfamiliar with chiropractic's specific codes and payer rules won't even recognize some of the errors as errors. At MYRI, chiropractic billing is the entire job — so the patterns that cost practices money are exactly what we're built to catch.",
      },
      {
        type: "plink",
        text: "The biggest of these hidden costs is usually denials \u2014 see",
        href: "/blog/why-chiropractic-claims-get-denied",
        linkText: "why chiropractic claims get denied",
        after: ", and the common questions in our chiropractic billing FAQ.",
      },
      {
        type: "h2",
        text: "Find out what your billing mistakes are costing",
      },
      {
        type: "p",
        text: "Most practices are genuinely surprised by the total when the small, invisible losses are added up. Our free 30-day billing review measures exactly that — your denial and appeal rates, timely-filing losses, underpayments, and unbilled services — and shows you the real number. No cost, no obligation. Sometimes the most valuable thing you can learn is how much money you've been losing without knowing it.",
      },
    ],
  },
  {
    slug: "should-you-outsource-chiropractic-billing",
    title: "Should You Outsource Your Chiropractic Billing? An Honest Guide",
    excerpt:
      "In-house or outsourced? A straight look at the real costs, trade-offs, and warning signs — so you can decide what actually fits your practice.",
    date: "2026-08-12",
    readTime: "7 min read",
    metaTitle:
      "Should You Outsource Chiropractic Billing? | MYRI",
    metaDescription:
      "An honest guide to outsourcing chiropractic billing: in-house vs. outsourced costs, warning signs of revenue leaks, and how to decide what fits.",
    body: [
      {
        type: "p",
        text: "If you run a chiropractic practice, billing is probably not why you got into this work — but it is the difference between getting paid for the care you provide and quietly leaving money on the table. At some point almost every practice owner asks the same question: should I keep billing in-house, or hand it to someone else? This is an honest look at that decision, including the parts most billing companies won't tell you.",
      },
      {
        type: "h2",
        text: "The real cost of in-house billing",
      },
      {
        type: "p",
        text: "In-house billing feels cheaper because the cost is hidden. When a staff member or your spouse handles claims part-time, there's no separate invoice — so it's easy to assume it's free. It isn't. The true cost of in-house billing includes salary or hours, benefits, billing software subscriptions, ongoing training on payer rule changes, and — the biggest hidden cost — the revenue lost to errors, denials that never get appealed, and claims that quietly age out.",
      },
      {
        type: "p",
        text: "For a solo or small practice, the person doing billing is often also answering phones, checking patients in, and handling a dozen other things. Billing becomes the task that gets done last, or not at all when the day gets busy. That's where revenue leaks: a denied claim that sits for three weeks, an underpayment nobody catches, a code that could have been billed but wasn't.",
      },
      {
        type: "h2",
        text: "The real cost of outsourced billing",
      },
      {
        type: "p",
        text: "Outsourced billing has a visible cost — usually a percentage of what's collected, a per-claim fee, or a flat monthly rate. Because it's a line item you can see, it can feel more expensive than in-house even when it isn't. The honest comparison isn't \"free in-house vs. paid outsourced.\" It's \"what you actually collect in-house vs. what you'd collect outsourced, minus the fee.\"",
      },
      {
        type: "p",
        text: "A good billing company earns its fee by collecting more than you would on your own: cleaner claims that get approved on the first pass, denials that actually get appealed, and consistent follow-up on aging claims. If outsourcing raises your collections by more than it costs, it pays for itself. If it doesn't, it's the wrong provider — not the wrong idea.",
      },
      {
        type: "h2",
        text: "Warning signs your billing is leaking revenue",
      },
      {
        type: "p",
        text: "Whether you keep billing in-house or outsource it, these are signs that money is slipping away right now:",
      },
      {
        type: "ul",
        items: [
          "Denials pile up without being appealed within a week or two.",
          "You don't know your practice's denial rate or first-pass approval rate off the top of your head.",
          "Claims regularly age past 90 days before anyone follows up.",
          "Billing gets set aside whenever the front desk gets busy.",
          "You're unsure whether you're coding 98940–98942 correctly, or leaving billable services unbilled.",
          "Personal injury (PIP) and Medicare claims feel like a guessing game.",
        ],
      },
      {
        type: "p",
        text: "If more than one or two of these sound familiar, revenue is leaking — and that's true no matter who is doing the billing.",
      },
      {
        type: "h2",
        text: "Why chiropractic billing is its own specialty",
      },
      {
        type: "p",
        text: "A general medical billing company can process claims, but chiropractic billing has its own rules that generalists routinely get wrong. Medicare only covers spinal manipulation with the correct modifier, and treats other services as statutorily non-covered — which requires specific documentation to bill compliantly. Personal injury and PIP billing varies state by state and involves liens, MedPay, and at-fault liability that most medical billers never touch. And chiropractic-specific coding (98940–98942) has nuances that directly affect whether you get paid.",
      },
      {
        type: "plink",
        text: "Want the specifics on any of these? Our",
        href: "/faq",
        linkText: "chiropractic billing FAQ",
        after: " answers the common questions on CPT codes, the Medicare AT modifier, PIP, and credentialing in plain language.",
      },
      {
        type: "p",
        text: "This is why \"who does your billing\" matters as much as \"in-house or outsourced.\" A generalist biller — in-house or outsourced — who doesn't know chiropractic will leave money uncollected and expose you to audit risk. Specialization isn't a marketing line here; it's the difference between clean claims and chronic denials.",
      },
      {
        type: "plink",
        text: "For a closer look at where that uncollected money actually goes, read",
        href: "/blog/true-cost-of-a-billing-mistake",
        linkText: "the true cost of a billing mistake",
        after: ".",
      },
      {
        type: "h2",
        text: "So — should you outsource?",
      },
      {
        type: "p",
        text: "Here's the honest answer: it depends on two things. First, whether your current billing is actually capturing the revenue you've earned — if it is, and you have the capacity to keep it that way, there may be no reason to change. Second, whether the alternative genuinely knows chiropractic. Outsourcing to another generalist won't fix a specialization problem.",
      },
      {
        type: "p",
        text: "Outsourcing tends to make the most sense when: billing keeps getting deprioritized behind patient care, your denial rate is climbing or unknown, you're spending time on billing that would be better spent on patients, or you're a new practice that wants billing set up correctly from day one instead of untangling problems later.",
      },
      {
        type: "quote",
        text: "The goal isn't to outsource for its own sake. It's to make sure the care you provide actually turns into revenue — reliably, compliantly, and without you having to become a billing expert on top of being a chiropractor.",
      },
      {
        type: "h2",
        text: "A no-pressure way to find out",
      },
      {
        type: "p",
        text: "If you're not sure where your practice stands, the simplest step is to have someone look at what's actually happening with your claims — what's being denied, what's being underpaid, and where revenue is slipping. MYRI Medical Billing offers a free 30-day billing review for exactly this. We work only in chiropractic, entirely remotely, across all 50 states — and if your billing is already running well, the review will tell you that too. No cost, no obligation.",
      },
    ],
  },
];

export function getPostBySlug(slug) {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

export const AUTHOR = {
  name: "Myriangeliz Fraguada",
  role: "Founder, MYRI Medical Billing",
  bio: "Myriangeliz Fraguada founded MYRI Medical Billing after directing the billing department of a chiropractic office in Heathrow, Florida. She has seven years of experience exclusively in chiropractic billing and holds an associate degree in general education.",
  url: "https://myrimedicalbilling.com/about",
};

// Hand-picked "keep reading" links: each post points to the guides a reader
// is most likely to need next.
const RELATED = {
  "hiring-a-chiropractic-biller-questions-answered": ["how-to-choose-a-chiropractic-billing-company", "should-you-outsource-chiropractic-billing", "chiropractic-billing-with-your-existing-ehr"],
  "medicare-chiropractic-claim-denials": ["medicare-chiropractic-documentation-improper-payments","medicare-chiropractic-compliance-abn-maintenance-care","why-chiropractic-claims-get-denied"],
  "chiropractic-icd-10-codes": ["chiropractic-cpt-codes-explained", "why-chiropractic-claims-get-denied", "medicare-chiropractic-documentation-improper-payments"],
  "medicare-chiropractic-documentation-improper-payments": ["medicare-chiropractic-compliance-abn-maintenance-care", "chiropractic-icd-10-codes", "why-chiropractic-claims-get-denied"],
  "january-deductible-reset-chiropractic-cash-flow": ["lessons-from-7-years-of-chiropractic-billing", "patient-billing-statements-patients-understand", "medicare-chiropractic-compliance-abn-maintenance-care"],
  "free-chiropractic-billing-check-revenuescan": ["what-happens-during-a-chiropractic-billing-audit", "why-chiropractic-claims-get-denied", "72-hour-denial-appeals"],
  "lessons-from-7-years-of-chiropractic-billing": ["january-deductible-reset-chiropractic-cash-flow", "why-chiropractic-claims-get-denied", "patient-billing-statements-patients-understand"],
  "florida-pip-billing-for-chiropractors": ["why-chiropractic-claims-get-denied", "true-cost-of-a-billing-mistake", "chiropractic-cpt-codes-explained"],
  "how-to-choose-a-chiropractic-billing-company": ["should-you-outsource-chiropractic-billing", "chiropractic-billing-with-your-existing-ehr", "what-happens-during-a-chiropractic-billing-audit"],
  "chiropractic-billing-with-your-existing-ehr": ["how-to-choose-a-chiropractic-billing-company", "should-you-outsource-chiropractic-billing", "what-happens-during-a-chiropractic-billing-audit"],
  "medicare-chiropractic-compliance-abn-maintenance-care": ["chiropractic-cpt-codes-explained", "why-chiropractic-claims-get-denied", "what-happens-during-a-chiropractic-billing-audit"],
  "patient-billing-statements-patients-understand": ["january-deductible-reset-chiropractic-cash-flow", "true-cost-of-a-billing-mistake", "should-you-outsource-chiropractic-billing"],
  "chiropractic-credentialing-new-providers": ["chiropractic-cpt-codes-explained", "why-chiropractic-claims-get-denied", "how-to-choose-a-chiropractic-billing-company"],
  "what-happens-during-a-chiropractic-billing-audit": ["free-chiropractic-billing-check-revenuescan", "true-cost-of-a-billing-mistake", "why-chiropractic-claims-get-denied"],
  "chiropractic-cpt-codes-explained": ["chiropractic-icd-10-codes", "medicare-chiropractic-compliance-abn-maintenance-care", "why-chiropractic-claims-get-denied"],
  "72-hour-denial-appeals": ["why-chiropractic-claims-get-denied", "true-cost-of-a-billing-mistake", "chiropractic-cpt-codes-explained"],
  "why-chiropractic-claims-get-denied": ["medicare-chiropractic-claim-denials", "chiropractic-cpt-codes-explained", "medicare-chiropractic-compliance-abn-maintenance-care"],
  "true-cost-of-a-billing-mistake": ["what-happens-during-a-chiropractic-billing-audit", "why-chiropractic-claims-get-denied", "should-you-outsource-chiropractic-billing"],
  "should-you-outsource-chiropractic-billing": ["how-to-choose-a-chiropractic-billing-company", "chiropractic-billing-with-your-existing-ehr", "true-cost-of-a-billing-mistake"],
};

export function getRelatedPosts(slug) {
  const picks = (RELATED[slug] || [])
    .map((s) => getPostBySlug(s))
    .filter(Boolean);
  if (picks.length >= 3) return picks.slice(0, 3);
  const extra = BLOG_POSTS.filter((p) => p.slug !== slug && !picks.includes(p));
  return [...picks, ...extra].slice(0, 3);
}
