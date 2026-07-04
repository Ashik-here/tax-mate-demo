# TAX MATE guided-return prototype

A static Australian 2025–26 tax-preparation interview. It asks one plain-language question at a time, branches around irrelevant sections, calculates supported amounts, and produces a myTax entry map.

## Run it

Open `index.html` directly, or serve the folder:

```powershell
python -m http.server 4173 --directory outputs/claim-compass
```

Then visit `http://127.0.0.1:4173`.

## Workflow

- Select an occupation to activate relevant employee-deduction questions.
- Answer Yes or No to skip or open detailed work, ABN and investment paths.
- Enter gross income and tax withheld from ATO income statements.
- Calculate D1–D5 work claims, sole-trader net income or loss, common personal deductions, tax, Medicare, MLS and HELP.
- Review records and unresolved eligibility checks.
- Use the final card-by-card map to copy figures into the corresponding myTax sections.

The current interview has 98 possible questions, but each user only sees the branches relevant to their answers.

## Calculation guardrails

- 88¢ car method with the 5,000 km limit shared for the same car across PAYG and ABN use
- 70¢ work-from-home method with phone and internet duplicate-claim prevention
- Eligible-uniform laundry calculation; $150 is treated as an evidence exception, not a claim cap
- Employee assets over $300 excluded until an effective life is supplied
- Business assets handled through confirmed simplified depreciation or provisional decline in value
- Unconfirmed non-commercial business losses deferred
- Donation and personal-super deductions prevented from creating or increasing a tax loss
- Personal-services-income, GST, residency, Medicare Entitlement Statement and evidence review flags
- 2025–26 resident and foreign-resident rates, LITO, Medicare, MLS, small-business offset and marginal study-loan repayment

## Product boundary

This prepares and explains a return; it does not lodge one or replace the ATO assessment. Complex CGT, foreign tax offsets, private-health rebate adjustments, SAPTO, trusts, partnerships, special professional averaging, every PSI scenario, and the Medicare family levy reduction still require specialist rule modules.

A production service needs versioned rules, automated regression tests, registered-tax-agent governance for any tax-agent service, Australian-hosted encrypted storage, Privacy Act and TFN controls, consent and retention controls, and annual tax-season sign-off.
