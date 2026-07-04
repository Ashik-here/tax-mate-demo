# TAX MATE: startup brief

Research checked 29 June 2026. This is product strategy, not Australian legal or tax advice.

## The verdict

Build it—but do not begin as an autonomous “AI tax agent” that guarantees the maximum refund.

Begin as an occupation-specific deduction discovery and evidence-preparation product. Partner with a registered tax agent before offering personalised advice that users can rely on or lodging a return.

## Correct the customer promise

A tax refund is not an annual payment based on an estimate. It is generally the difference between tax already withheld or credited and the person’s final assessed liability.

A deduction reduces taxable income; it is not refunded dollar-for-dollar. For example, a valid $200 deduction may reduce tax by roughly $60 for someone at a 30% marginal rate, before other factors.

Two important examples:

- Normal home-to-work driving is generally private. Work trips between locations, shifting workplaces, or the narrow bulky-tools exception may qualify.
- Protective footwear such as steel-capped boots may qualify when it protects against a work risk. Ordinary closed shoes generally do not, even if an employer requires them.

## Existing competitors

This is not an empty market:

- Tax Simple markets a conversational AI return and identifies itself as a registered tax agent.
- TaxFox scans bank transactions for possible deductions and supports self-lodgment or accountant export.
- TaxTank provides bank feeds, logbooks, tax reports and a myTax self-lodgment workflow.
- GoTax, Precent and Night Tax combine guided software or AI with registered-agent review.
- Receipt and deduction-preparation tools include Kashio, TaxWiz and Claimly.

The gap is not “AI tax exists nowhere.” The opening is a trusted, explainable and occupation-specific workflow that gathers the right evidence all year and refuses unsafe claims.

## Regulatory boundary

Under the Tax Agent Services Act regime, a service may be a tax agent service when it determines or advises on a person’s tax liabilities, obligations or entitlements in circumstances where the person can reasonably be expected to rely on it.

The Tax Practitioners Board says:

- Non-customised accounting software, including calculators or a lodgment feature, may be a tool rather than a tax agent service.
- Customised advice or configuration for a client’s specific tax outcome is likely to be a tax agent service.
- A disclaimer helps but does not decide the issue by itself.
- A provider intending to offer relied-upon tax agent services for a fee can register or engage registered practitioners to provide or supervise the service.

The TPB currently lists maximum civil penalties for charging for an unregistered tax agent service of $82,500 for an individual and $412,500 for a company. Advertising an unregistered service also carries separate potential penalties.

Recommended route:

1. Keep the validation prototype generic, user-controlled and non-lodging.
2. Obtain written advice from an Australian lawyer familiar with TASA and from the TPB before charging.
3. Contract a registered tax agent to sign off every question, rule and annual update.
4. For personalised production advice or lodgment, operate through a registered tax-agent entity or a properly supervised registered-agent partnership.
5. Carry appropriate professional indemnity and cyber insurance.

## Data and platform obligations

- Do not collect a TFN, myGov password or ATO credential in the MVP.
- TFN handling is specially regulated. Only lawful recipients may request or use it, and the TFN Rule covers collection, storage, disclosure, security and disposal.
- Design for Australian Privacy Principles, consent, deletion, access, encryption, breach response and Australian data residency from day one.
- Sending data to an external AI provider may be a third-party disclosure. Get informed consent and use an enterprise arrangement that does not train on customer data.
- Direct ATO connectivity is a later phase. ATO digital services require DSP registration, testing and compliance with the DSP Operational Security Framework; the Practitioner Lodgment Service is for tax professionals.
- Avoid claims such as “perfect return,” “guaranteed maximum refund,” “ATO approved” or “100% accurate” unless they can be proved.

## The product wedge

Start with one PAYG occupation, not every Australian taxpayer.

Recommended pilot: nurses and aged-care workers.

Why:

- clear community and employer distribution channels
- repeatable questions about registration, union fees, uniforms, protective footwear, laundry, CPD, phone use and travel between workplaces
- less business-accounting complexity than sole traders
- strong word of mouth inside workplaces

The core output should be an evidence-ready “claim pack,” not a magic refund number:

- likely eligible
- needs review
- not eligible
- amount and calculation
- exact evidence required
- ATO source and rule version
- user confirmation and audit trail

Use a deterministic, versioned rules engine for tax outcomes. Use an LLM only to understand conversational answers and explain the rule. The language model should never invent eligibility, rates or return labels.

## Business model

Best initial model:

- Free: deduction health check
- $19–29/year: year-round receipt capture, reminders and myTax-ready claim pack
- $59–89: optional registered-agent review and lodgment
- B2B2C: employers, unions and staffing agencies pay per eligible employee

Pure B2C lodgment is seasonal and paid acquisition may be expensive. Year-round evidence capture and employer/union distribution improve retention and acquisition economics.

## Important market change

The Treasury Laws Amendment (Tax Reform No. 1) Bill 2026 proposes an optional standard deduction of up to $1,000 for eligible labour-income earners from the 2026–27 income year. If enacted, people with small work-related expenses will need less deduction software.

That makes the best target users:

- employees with substantiated expenses above $1,000
- workers with travel, equipment, CPD or multi-site complexity
- users deciding between the standard deduction and itemising
- people who need year-round evidence, not a July-only questionnaire

## Six-week validation plan

### Week 1: regulatory design

- One-hour TASA review with a specialist lawyer
- One registered tax agent as a paid adviser
- Define the “tool versus tax service” boundary in writing
- Choose one occupation and one income year

### Week 2: customer discovery

- Interview 15 workers and 5 tax agents
- Ask what they claimed, what they missed, what evidence they lacked and what they paid
- Do not pitch first; measure actual pain

Success signal: at least 8 workers provide receipts or last year’s deduction summary and at least 5 say they would pay $20 or ask their employer to provide it.

### Weeks 3–4: concierge pilot

- Run the clickable prototype with 10 users
- A registered agent manually checks every generated checklist
- Record false positives, missed questions, completion time and trust objections

### Weeks 5–6: paid test

- Landing page with a $19 refundable founding-member preorder
- One workplace, union branch or staffing-agency pilot
- No ATO integration; export a claim pack or hand off to the reviewing agent

Go forward if:

- completion is under 10 minutes
- agent correction rate is below 5% of proposed items
- at least 20% of qualified visitors start the interview
- at least 10% of completed users pay
- median supported deductions exceed the proposed $1,000 standard deduction

## Primary sources

- [TPB guidance for digital service providers](https://www.tpb.gov.au/sites/default/files/2026-04/TPB%28GS%29%2014_2011_Digital%20service%20providers%20and%20the%20Tax%20Agent%20Services%20Act%202009.pdf)
- [TPB civil penalty provisions](https://www.tpb.gov.au/civil-penalty-provisions)
- [ATO claiming deductions](https://www.ato.gov.au/myTax25Deductions)
- [ATO deductions by occupation](https://www.ato.gov.au/individuals-and-families/income-deductions-offsets-and-records/occupation-and-industry-specific-guides)
- [ATO DSP Operational Security Framework](https://softwaredevelopers.ato.gov.au/operational_framework)
- [OAIC TFN rules](https://www.oaic.gov.au/privacy/privacy-legislation/the-privacy-act/tax-file-numbers)
- [Parliamentary Library: proposed $1,000 standard deduction](https://www.aph.gov.au/Parliamentary_Business/Bills_Legislation/bd/bd2526/26bd067)
