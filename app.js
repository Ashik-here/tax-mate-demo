const STORAGE_KEY = "tax-mate-guided-return-v5";
const CAR_RATE = 0.88;
const CAR_KM_CAP = 5000;
const WFH_RATE = 0.7;
const MAX_AMOUNT = 100000000;
const MEDICARE_LOW_INCOME = 28011;

const sectionOrder = ["about", "income", "work", "abn", "investments", "checks", "summary"];
const sectionNames = {
  about: "About you",
  income: "Income",
  work: "Work expenses",
  abn: "ABN income",
  investments: "Investments",
  checks: "Final checks",
  summary: "myTax guide",
};

const occupationProfiles = {
  retail: {
    label: "Retail or supermarket",
    short: "Retail worker",
    description: "Store, supermarket, pharmacy, fashion or sales assistant",
    deductions: ["uniform", "laundry", "travel", "phone", "union", "tools", "education", "overtime", "subscriptions"],
    uniformTitle: "Did you pay for a compulsory logo uniform, protective clothing or protective footwear for your retail job?",
    uniformHelp: "Everyday store clothes, black pants, makeup and ordinary closed shoes are private—even when your manager requires them.",
    toolsTitle: "Did you buy work equipment such as a calculator, scanner accessory or other item your employer didn’t provide?",
  },
  hospitality: {
    label: "Hospitality",
    short: "Hospitality worker",
    description: "Cafe, restaurant, bar, hotel or kitchen work",
    deductions: ["uniform", "laundry", "travel", "phone", "union", "tools", "education", "overtime", "subscriptions"],
    uniformTitle: "Did you buy an eligible uniform, chef clothing or protective footwear for hospitality work?",
    uniformHelp: "Ordinary black clothing and ordinary shoes are usually private. Distinctive compulsory uniforms and genuinely protective items may qualify.",
    toolsTitle: "Did you buy knives, small tools or equipment used to perform your hospitality duties?",
  },
  construction: {
    label: "Trades or construction",
    short: "Trade or site worker",
    description: "Construction, electrical, plumbing, mining or site work",
    deductions: ["uniform", "laundry", "travel", "phone", "union", "tools", "education", "overtime", "sun", "subscriptions"],
    uniformTitle: "Did you buy protective clothing, steel-cap boots, hi-vis gear or a compulsory uniform?",
    uniformHelp: "Protective items must address a real work risk. Ordinary clothing remains private.",
    toolsTitle: "Did you buy tools or equipment that you use for your current trade?",
  },
  health: {
    label: "Health or care",
    short: "Health or care worker",
    description: "Nursing, aged care, disability, allied health or community care",
    deductions: ["uniform", "laundry", "travel", "phone", "union", "tools", "education", "overtime", "subscriptions"],
    uniformTitle: "Did you buy a compulsory uniform, protective clothing or protective footwear for your health or care role?",
    uniformHelp: "Ordinary clothing and ordinary non-slip shoes are generally private unless they have protective qualities or form part of an eligible uniform.",
    toolsTitle: "Did you buy equipment such as a stethoscope, watch, bag or other item used for your current duties?",
  },
  transport: {
    label: "Transport or delivery",
    short: "Transport worker",
    description: "Driving, warehousing, delivery, rideshare or logistics",
    deductions: ["uniform", "laundry", "travel", "phone", "union", "tools", "education", "overtime", "sun", "subscriptions"],
    uniformTitle: "Did you buy protective clothing, safety footwear or a compulsory uniform for transport work?",
    uniformHelp: "Ordinary clothing and the ordinary trip to your depot or workplace are private.",
    toolsTitle: "Did you buy work equipment that your employer didn’t provide?",
  },
  office: {
    label: "Office, tech or professional",
    short: "Office or professional worker",
    description: "Administration, technology, finance, professional or hybrid work",
    deductions: ["travel", "phone", "union", "tools", "education", "wfh", "subscriptions"],
    uniformTitle: "Did you buy protective or distinctive compulsory clothing for your role?",
    uniformHelp: "Business attire, suits and ordinary office clothing are private.",
    toolsTitle: "Did you buy a monitor, keyboard, headset, laptop accessory or other equipment for work?",
  },
  education: {
    label: "Education or childcare",
    short: "Education worker",
    description: "Teacher, tutor, educator, childcare or support work",
    deductions: ["uniform", "laundry", "travel", "phone", "union", "tools", "education", "wfh", "subscriptions", "sun"],
    uniformTitle: "Did you buy protective clothing or a distinctive compulsory uniform for education or childcare work?",
    uniformHelp: "Ordinary clothing and ordinary shoes remain private.",
    toolsTitle: "Did you buy teaching aids, stationery, equipment or resources that were not reimbursed?",
  },
  cleaning: {
    label: "Cleaning or security",
    short: "Cleaning or security worker",
    description: "Commercial cleaning, security, maintenance or service work",
    deductions: ["uniform", "laundry", "travel", "phone", "union", "tools", "education", "overtime", "sun", "subscriptions"],
    uniformTitle: "Did you buy protective clothing, protective footwear or a compulsory uniform?",
    uniformHelp: "The item must be protective or part of an eligible distinctive uniform.",
    toolsTitle: "Did you buy tools, cleaning equipment or safety items your employer didn’t provide?",
  },
  creative: {
    label: "Creative or media",
    short: "Creative worker",
    description: "Design, content, production, performance or media",
    deductions: ["uniform", "travel", "phone", "union", "tools", "education", "wfh", "subscriptions"],
    uniformTitle: "Did you buy occupation-specific or protective clothing—not ordinary fashion clothing?",
    uniformHelp: "Most ordinary clothing and grooming costs remain private, even when appearance matters for work.",
    toolsTitle: "Did you buy cameras, audio gear, software accessories or other equipment used for current work?",
  },
  other: {
    label: "Another occupation",
    short: "Employee",
    description: "TAX MATE will use the general employee deduction rules",
    deductions: ["uniform", "laundry", "travel", "phone", "union", "tools", "education", "wfh", "overtime", "sun", "subscriptions"],
    uniformTitle: "Did you buy protective, occupation-specific or distinctive compulsory clothing for work?",
    uniformHelp: "Ordinary clothing is private even when worn only at work.",
    toolsTitle: "Did you buy tools or equipment used to perform your current duties?",
  },
};

const yesNo = [
  { value: "yes", label: "Yes", description: "Ask me the relevant follow-up questions" },
  { value: "no", label: "No", description: "Skip this section" },
];

const state = {
  index: 0,
  answers: {},
  summary: false,
};

const els = {
  sectionLabel: document.querySelector("#sectionLabel"),
  questionCount: document.querySelector("#questionCount"),
  progressBar: document.querySelector("#progressBar"),
  progressPercent: document.querySelector("#progressPercent"),
  interviewView: document.querySelector("#interviewView"),
  summaryView: document.querySelector("#summaryView"),
  questionKicker: document.querySelector("#questionKicker"),
  questionTitle: document.querySelector("#questionTitle"),
  questionHelp: document.querySelector("#questionHelp"),
  answerArea: document.querySelector("#answerArea"),
  ruleBox: document.querySelector("#ruleBox"),
  ruleText: document.querySelector("#ruleText"),
  backButton: document.querySelector("#backButton"),
  skipButton: document.querySelector("#skipButton"),
  continueButton: document.querySelector("#continueButton"),
  journeySteps: [...document.querySelectorAll("[data-section-nav]")],
  caseName: document.querySelector("#caseName"),
  caseProfile: document.querySelector("#caseProfile"),
  liveDeductions: document.querySelector("#liveDeductions"),
  incomeStatus: document.querySelector("#incomeStatus"),
  workStatus: document.querySelector("#workStatus"),
  abnStatus: document.querySelector("#abnStatus"),
  investmentStatus: document.querySelector("#investmentStatus"),
  foundList: document.querySelector("#foundList"),
  summaryTitle: document.querySelector("#summaryTitle"),
  outcomeCard: document.querySelector("#outcomeCard"),
  outcomeType: document.querySelector("#outcomeType"),
  outcomeAmount: document.querySelector("#outcomeAmount"),
  outcomeCaption: document.querySelector("#outcomeCaption"),
  taxableIncome: document.querySelector("#taxableIncome"),
  workDeductionTotal: document.querySelector("#workDeductionTotal"),
  abnNetResult: document.querySelector("#abnNetResult"),
  creditsTotal: document.querySelector("#creditsTotal"),
  taxBreakdown: document.querySelector("#taxBreakdown"),
  maximiserPanel: document.querySelector("#maximiserPanel"),
  entryCount: document.querySelector("#entryCount"),
  atoEntryMap: document.querySelector("#atoEntryMap"),
  deductionBreakdown: document.querySelector("#deductionBreakdown"),
  reviewList: document.querySelector("#reviewList"),
  printButton: document.querySelector("#printButton"),
  editAnswersButton: document.querySelector("#editAnswersButton"),
  startOverButton: document.querySelector("#startOverButton"),
};

function answer(key) {
  return state.answers[key];
}

function isYes(key) {
  return answer(key) === "yes";
}

function numberAnswer(key, allowNegative = false) {
  const value = Number(answer(key));
  if (!Number.isFinite(value)) return 0;
  return allowNegative
    ? Math.max(-MAX_AMOUNT, Math.min(MAX_AMOUNT, value))
    : Math.max(0, Math.min(MAX_AMOUNT, value));
}

function selectedAnswer(key, value) {
  return Array.isArray(answer(key)) && answer(key).includes(value);
}

function occupationProfile() {
  return occupationProfiles[answer("occupation")] || occupationProfiles.other;
}

function profileHasDeduction(type) {
  return occupationProfile().deductions.includes(type);
}

function formatMoney(value) {
  return new Intl.NumberFormat("en-AU", {
    style: "currency",
    currency: "AUD",
    maximumFractionDigits: 0,
  }).format(Math.round(Number(value) || 0));
}

function display(valueOrFunction) {
  return typeof valueOrFunction === "function" ? valueOrFunction() : valueOrFunction;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function estimatedIncomeBeforeDeductions() {
  return numberAnswer("salaryIncome")
    + numberAnswer("otherSalaryIncome")
    + numberAnswer("allowanceIncome")
    + (isYes("hasAbnIncome") ? numberAnswer("abnGrossIncome") : 0)
    + (isYes("hasInvestments") ? (
      numberAnswer("interestIncome")
      + numberAnswer("dividendTaxableIncome")
      + numberAnswer("netCapitalGain")
      + numberAnswer("rentalNetIncome", true)
      + numberAnswer("managedFundTaxableIncome")
    ) : 0)
    + (isYes("hasForeignIncome") ? numberAnswer("foreignTaxableIncome") : 0);
}

const questions = [
  {
    id: "internationalStudent",
    section: "about",
    kicker: "First, your situation",
    title: "Are you an international student in Australia?",
    help: "This affects the residency and Medicare questions—not the work-expense rules.",
    kind: "choice",
    options: yesNo,
  },
  {
    id: "occupation",
    section: "about",
    kicker: "Your main job",
    title: "What type of work earned most of your salary?",
    help: "TAX MATE will use the ATO questions that fit this occupation.",
    kind: "choice",
    options: Object.entries(occupationProfiles).map(([value, item]) => ({
      value,
      label: item.label,
      description: item.description,
    })),
  },
  {
    id: "fullName",
    section: "about",
    kicker: "Your case file",
    title: "What name should we put on this summary?",
    help: "This prototype does not need your full TFN or myGov login.",
    kind: "text",
    placeholder: "Your name",
  },
  {
    id: "courseDuration",
    section: "about",
    kicker: "International student",
    title: "How long is your Australian course?",
    help: "Course duration is a useful residency signal, but your complete circumstances still decide tax residency.",
    kind: "choice",
    options: [
      { value: "over6", label: "6 months or more", description: "You may generally be an Australian resident for tax purposes" },
      { value: "under6", label: "Less than 6 months", description: "Foreign-resident treatment may be more likely" },
      { value: "unsure", label: "I’m not sure", description: "TAX MATE will flag residency for review" },
    ],
    when: () => isYes("internationalStudent"),
    rule: "ATO guidance says an overseas student enrolled in a course lasting 6 months or more may be an Australian resident for tax purposes. Visa status and tax residency are different.",
  },
  {
    id: "taxResidency",
    section: "about",
    kicker: "Tax residency",
    title: "For 2025–26, what was your Australian tax-residency status?",
    help: () => isYes("internationalStudent")
      ? "Many international students on courses of 6 months or more are residents for tax purposes, but this is not automatic."
      : "This is tax residency—not citizenship or immigration status.",
    kind: "choice",
    options: [
      { value: "resident", label: "Australian resident for tax", description: "Resident rates and the tax-free threshold generally apply" },
      { value: "foreign", label: "Foreign resident for tax", description: "No tax-free threshold and no Medicare levy" },
      { value: "unsure", label: "I’m not sure", description: "Calculate provisionally and flag this before lodging" },
    ],
    allowReview: true,
  },
  {
    id: "salaryIncome",
    section: "income",
    kicker: "ATO income statement",
    title: "What is your total salary and wages?",
    help: "Copy the gross amount from ATO online services after your income statement is marked Tax ready.",
    kind: "currency",
    placeholder: "0",
    validate: (value) => Number(value) >= 0,
  },
  {
    id: "taxWithheld",
    section: "income",
    kicker: "ATO income statement",
    title: "How much PAYG tax was withheld from that income?",
    help: "This is the tax already sent to the ATO by your employer—not your take-home pay.",
    kind: "currency",
    placeholder: "0",
  },
  {
    id: "otherJobs",
    section: "income",
    kicker: "Other employment",
    title: "Did you have another employer or second job during the year?",
    help: "Include jobs that ended during the year, even if they lasted only a few weeks.",
    kind: "choice",
    options: yesNo,
  },
  {
    id: "otherSalaryIncome",
    section: "income",
    kicker: "Second job",
    title: "What was the salary or wage income from your other jobs?",
    help: "Add the gross income amounts from the other income statements.",
    kind: "currency",
    when: () => isYes("otherJobs"),
  },
  {
    id: "otherTaxWithheld",
    section: "income",
    kicker: "Second job",
    title: "How much tax was withheld from those other jobs?",
    help: "Add their PAYG withholding amounts.",
    kind: "currency",
    when: () => isYes("otherJobs"),
  },
  {
    id: "receivedAllowances",
    section: "income",
    kicker: "Allowances",
    title: "Did an employer pay you allowances, tips or bonuses not already included above?",
    help: "Examples include uniform, transport, tools, laundry or overtime-meal allowances.",
    kind: "choice",
    options: yesNo,
  },
  {
    id: "allowanceIncome",
    section: "income",
    kicker: "Allowances",
    title: "What is the total assessable allowance, tip or bonus amount?",
    help: "Receiving an allowance does not automatically create an equal deduction.",
    kind: "currency",
    when: () => isYes("receivedAllowances"),
    rule: "You can only deduct an expense actually incurred, directly related to work and not reimbursed—even when an allowance was paid.",
  },
  {
    id: "eligibleUniform",
    section: "work",
    kicker: "Clothing and protection",
    title: () => occupationProfile().uniformTitle,
    help: () => occupationProfile().uniformHelp,
    kind: "choice",
    options: yesNo,
    when: () => profileHasDeduction("uniform"),
    rule: "Eligible items can include protective clothing, occupation-specific clothing, a distinctive compulsory uniform or a registered non-compulsory uniform. Conventional clothing is private.",
  },
  {
    id: "uniformCost",
    section: "work",
    kicker: "Eligible clothing",
    title: "How much did you personally pay for the eligible items?",
    help: "Remove anything reimbursed by your employer and exclude ordinary clothing.",
    kind: "currency",
    when: () => isYes("eligibleUniform"),
  },
  {
    id: "launderedUniform",
    section: "work",
    kicker: "Laundry",
    title: "Did you wash eligible uniforms or protective clothing at home?",
    help: "Only clothing that qualifies for a work deduction can create a laundry claim.",
    kind: "choice",
    options: yesNo,
    when: () => isYes("eligibleUniform") && profileHasDeduction("laundry"),
  },
  {
    id: "workOnlyLoads",
    section: "work",
    kicker: "Laundry calculation",
    title: "How many work-clothes-only washing loads did you do during the year?",
    help: "TAX MATE uses the ATO reasonable basis of $1 per work-only load.",
    kind: "number",
    suffix: "loads",
    when: () => isYes("launderedUniform"),
    rule: "$150 is a written-evidence exception—not an automatic claim or maximum deduction.",
  },
  {
    id: "mixedLoads",
    section: "work",
    kicker: "Laundry calculation",
    title: "How many mixed work-and-private loads included the eligible clothing?",
    help: "TAX MATE uses 50¢ for each mixed load.",
    kind: "number",
    suffix: "loads",
    when: () => isYes("launderedUniform"),
  },
  {
    id: "workplaceTravel",
    section: "work",
    kicker: "Transport",
    title: "Did you travel directly between workplaces, stores, jobs, clients or an alternative work location?",
    help: "Do not include the ordinary trip from home to your usual workplace—even when public transport was unavailable.",
    kind: "choice",
    options: yesNo,
    when: () => profileHasDeduction("travel"),
    rule: "Travel directly between workplaces can qualify. Ordinary home-to-work travel is generally private regardless of car, bus, train, distance or shift time.",
  },
  {
    id: "travelMode",
    section: "work",
    kicker: "Eligible work travel",
    title: "How did you make those eligible work trips?",
    help: "Choose the methods you actually used.",
    kind: "multi",
    options: [
      { value: "car", label: "My own car", description: "Use eligible work kilometres" },
      { value: "public", label: "Public transport or rideshare", description: "Use the actual eligible fares" },
    ],
    when: () => isYes("workplaceTravel"),
  },
  {
    id: "workCarKm",
    section: "work",
    kicker: "Work car method",
    title: "How many eligible work kilometres did you drive?",
    help: "TAX MATE applies 88¢ per kilometre and caps this method at 5,000 km per car.",
    kind: "number",
    suffix: "eligible km",
    when: () => selectedAnswer("travelMode", "car"),
    rule: "The cents-per-kilometre rate includes fuel, registration, insurance, servicing and depreciation. Do not claim those costs again.",
  },
  {
    id: "workPublicTransport",
    section: "work",
    kicker: "Work travel fares",
    title: "What did you pay for eligible public transport, taxi or rideshare trips?",
    help: "Include only travel in performing work—not normal home-to-work fares.",
    kind: "currency",
    when: () => selectedAnswer("travelMode", "public"),
  },
  {
    id: "workPhone",
    section: "work",
    kicker: "Phone and internet",
    title: "Did you personally pay for phone or internet use required by your job?",
    help: "Do not include an employer-provided service or any reimbursed amount.",
    kind: "choice",
    options: yesNo,
    when: () => profileHasDeduction("phone"),
  },
  {
    id: "phoneAnnualCost",
    section: "work",
    kicker: "Phone and internet",
    title: "What was the total cost of the bills for the period you used them for work?",
    help: "TAX MATE will apply your work-use percentage next.",
    kind: "currency",
    when: () => isYes("workPhone"),
  },
  {
    id: "phoneWorkPercent",
    section: "work",
    kicker: "Work-use split",
    title: "What percentage was genuinely work-related?",
    help: "Use a representative usage record—not a guess.",
    kind: "number",
    suffix: "%",
    max: 100,
    when: () => isYes("workPhone"),
  },
  {
    id: "unionFees",
    section: "work",
    kicker: "Memberships",
    title: "Did you pay union fees or a professional association membership related to this job?",
    help: "Annual membership fees may qualify. Joining fees and private benefits can be different.",
    kind: "choice",
    options: yesNo,
    when: () => profileHasDeduction("union"),
  },
  {
    id: "unionFeeAmount",
    section: "work",
    kicker: "Memberships",
    title: "How much did you pay in eligible annual fees?",
    help: "Use the annual statement or receipts.",
    kind: "currency",
    when: () => isYes("unionFees"),
  },
  {
    id: "boughtTools",
    section: "work",
    kicker: "Tools and equipment",
    title: () => occupationProfile().toolsTitle,
    help: "The item must be used to perform your current employment duties and not be reimbursed.",
    kind: "choice",
    options: yesNo,
    when: () => profileHasDeduction("tools"),
  },
  {
    id: "toolCost",
    section: "work",
    kicker: "Tools and equipment",
    title: "What was the cost of the item or eligible set?",
    help: "Items over $300 are generally claimed through decline in value rather than all at once.",
    kind: "currency",
    when: () => isYes("boughtTools"),
  },
  {
    id: "toolWorkPercent",
    section: "work",
    kicker: "Tools and equipment",
    title: "What percentage of its use was for this job?",
    help: "Private use must be removed.",
    kind: "number",
    suffix: "%",
    max: 100,
    when: () => isYes("boughtTools"),
  },
  {
    id: "toolLife",
    section: "work",
    kicker: "Decline in value",
    title: "What effective life are you using for this item?",
    help: "For this prototype, TAX MATE uses prime-cost decline in value for a full year. Confirm the ATO effective life and purchase date before lodging.",
    kind: "number",
    suffix: "years",
    min: 1,
    max: 100,
    when: () => isYes("boughtTools") && numberAnswer("toolCost") > 300,
    allowReview: true,
  },
  {
    id: "selfEducation",
    section: "work",
    kicker: "Courses and training",
    title: "Did you pay for a course, seminar, certificate or training related to your work?",
    help: "The course needs a close connection to the work you were already doing.",
    kind: "choice",
    options: yesNo,
    when: () => profileHasDeduction("education"),
  },
  {
    id: "educationCurrentRole",
    section: "work",
    kicker: "Course connection",
    title: "Did the training maintain or improve skills used in your current job?",
    help: "Training mainly designed to get a new job or enter a new profession is generally excluded.",
    kind: "choice",
    options: yesNo,
    when: () => isYes("selfEducation"),
  },
  {
    id: "educationCost",
    section: "work",
    kicker: "Eligible training",
    title: "How much did you personally pay for the eligible training and related costs?",
    help: "Exclude HELP repayments, reimbursed costs and costs unrelated to your current work.",
    kind: "currency",
    when: () => isYes("educationCurrentRole"),
  },
  {
    id: "workedFromHome",
    section: "work",
    kicker: "Working from home",
    title: "Did you perform substantial employment duties from home and incur additional running costs?",
    help: "Minor tasks such as occasionally checking a roster or message are not enough.",
    kind: "choice",
    options: yesNo,
    when: () => profileHasDeduction("wfh"),
  },
  {
    id: "wfhHours",
    section: "work",
    kicker: "Working from home",
    title: "How many work-from-home hours did you record?",
    help: "TAX MATE applies 70¢ per hour. This already includes energy, phone, internet, stationery and computer consumables.",
    kind: "number",
    suffix: "hours",
    when: () => isYes("workedFromHome"),
    rule: "When the 70¢ fixed rate is used, phone and internet cannot be claimed again separately.",
  },
  {
    id: "overtimeMeals",
    section: "work",
    kicker: "Overtime meals",
    title: "Did you buy meals while working overtime?",
    help: "Ordinary meals, snacks and lunches are private.",
    kind: "choice",
    options: yesNo,
    when: () => profileHasDeduction("overtime"),
  },
  {
    id: "overtimeAllowance",
    section: "work",
    kicker: "Overtime allowance",
    title: "Did you receive and declare a qualifying overtime meal allowance?",
    help: "Without a qualifying allowance arrangement, the meal is generally private.",
    kind: "choice",
    options: yesNo,
    when: () => isYes("overtimeMeals"),
  },
  {
    id: "overtimeMealCost",
    section: "work",
    kicker: "Overtime meals",
    title: "What eligible overtime-meal cost did you actually incur?",
    help: "The reasonable-amount rules affect evidence; they do not create a deduction when nothing was spent.",
    kind: "currency",
    when: () => isYes("overtimeAllowance"),
  },
  {
    id: "sunProtection",
    section: "work",
    kicker: "Outdoor work",
    title: "Did you buy sun protection or safety items for outdoor duties?",
    help: "Examples include sunscreen, protective sunglasses or a protective hat used for work.",
    kind: "choice",
    options: yesNo,
    when: () => profileHasDeduction("sun"),
  },
  {
    id: "sunProtectionCost",
    section: "work",
    kicker: "Outdoor protection",
    title: "How much did you pay for the work-related portion?",
    help: "Remove private use and reimbursed costs.",
    kind: "currency",
    when: () => isYes("sunProtection"),
  },
  {
    id: "workSubscriptions",
    section: "work",
    kicker: "Subscriptions and resources",
    title: "Did you pay for job-specific subscriptions, reference material or software?",
    help: "The content must directly relate to your current income-earning duties.",
    kind: "choice",
    options: yesNo,
    when: () => profileHasDeduction("subscriptions"),
  },
  {
    id: "subscriptionCost",
    section: "work",
    kicker: "Work subscriptions",
    title: "How much was the eligible work-related portion?",
    help: "Remove private use and any employer reimbursement.",
    kind: "currency",
    when: () => isYes("workSubscriptions"),
  },
  {
    id: "hasAbnIncome",
    section: "abn",
    kicker: "ABN and contracting",
    title: "Did you earn any income using an ABN or as a sole trader?",
    help: "Examples include delivery platforms, rideshare, freelancing, cleaning, tutoring, trades or direct clients.",
    kind: "choice",
    options: yesNo,
  },
  {
    id: "abnActivity",
    section: "abn",
    kicker: "Your ABN activity",
    title: "What best describes the ABN income?",
    help: "This helps TAX MATE identify business, GST and personal-services-income checks.",
    kind: "choice",
    options: [
      { value: "delivery", label: "Delivery or rideshare", description: "Platform or transport activity" },
      { value: "freelance", label: "Freelance or personal services", description: "Income mainly from your labour or skills" },
      { value: "trade", label: "Trade or service business", description: "Jobs completed for clients" },
      { value: "sales", label: "Selling goods", description: "Products, stock or online sales" },
      { value: "other", label: "Another activity", description: "Use the general sole-trader questions" },
    ],
    when: () => isYes("hasAbnIncome"),
  },
  {
    id: "abnGrossIncome",
    section: "abn",
    kicker: "Business income",
    title: "What was your gross ABN income before expenses?",
    help: "Use platform annual statements, invoices and business bank records.",
    kind: "currency",
    when: () => isYes("hasAbnIncome"),
  },
  {
    id: "gstRegistered",
    section: "abn",
    kicker: "GST",
    title: "Were you registered or required to be registered for GST?",
    help: "Ride-sourcing generally requires GST registration regardless of turnover. Other businesses generally register from the applicable turnover threshold.",
    kind: "choice",
    options: yesNo,
    when: () => isYes("hasAbnIncome"),
    rule: "If registered for GST, income-tax figures generally exclude GST collected and expenses exclude claimable GST credits.",
  },
  {
    id: "abnIsPsi",
    section: "abn",
    kicker: "Personal services income",
    title: "Was more than half of this income mainly a reward for your personal effort or skills?",
    help: "Examples can include consulting, design, cleaning, tutoring, IT work and labour-only contracting.",
    kind: "choice",
    options: [
      ...yesNo,
      { value: "unsure", label: "I’m not sure", description: "Flag the PSI rules for review" },
    ],
    when: () => isYes("hasAbnIncome") && ["freelance", "trade", "other"].includes(answer("abnActivity")),
    allowReview: true,
  },
  {
    id: "smallBusinessOffsetEligible",
    section: "abn",
    kicker: "Small business tax offset",
    title: "Does this sole-trader income qualify for the small business income tax offset?",
    help: "The offset can be up to $1,000. PSI that is not from a personal services business is generally excluded.",
    kind: "choice",
    options: [
      ...yesNo,
      { value: "unsure", label: "I’m not sure", description: "Flag the offset for review instead of applying it" },
    ],
    when: () => isYes("hasAbnIncome"),
    allowReview: true,
  },
  {
    id: "abnExpenses",
    section: "abn",
    kicker: "Business expenses",
    title: "Which business costs did you personally pay?",
    help: "Choose every category that directly helped earn the ABN income.",
    kind: "multi",
    options: [
      { value: "car", label: "Business car travel", description: "Client, job or delivery kilometres" },
      { value: "materials", label: "Materials or stock", description: "Goods and consumables" },
      { value: "phone", label: "Phone or internet", description: "Business-use portion" },
      { value: "platform", label: "Platform or software fees", description: "Apps, commissions and subscriptions" },
      { value: "insurance", label: "Insurance or professional fees", description: "Business cover and support" },
      { value: "equipment", label: "Equipment or tools", description: "Business assets" },
      { value: "other", label: "Other operating costs", description: "Advertising, rent, utilities or travel" },
    ],
    when: () => isYes("hasAbnIncome"),
  },
  {
    id: "abnCarKm",
    section: "abn",
    kicker: "Business car travel",
    title: "How many eligible ABN kilometres did you drive?",
    help: "Do not include private travel or the ordinary trip to a regular employment workplace.",
    kind: "number",
    suffix: "eligible km",
    when: () => selectedAnswer("abnExpenses", "car"),
  },
  {
    id: "sameCar",
    section: "abn",
    kicker: "Car method limit",
    title: "Was this the same car used for your PAYG work kilometres?",
    help: "The 5,000 km cents-per-kilometre limit applies per car across income-producing uses.",
    kind: "choice",
    options: yesNo,
    when: () => selectedAnswer("abnExpenses", "car") && selectedAnswer("travelMode", "car"),
  },
  {
    id: "abnMaterialsCost",
    section: "abn",
    kicker: "Materials and stock",
    title: "What was the deductible cost of materials, stock or consumables?",
    help: "Use GST-exclusive figures if you can claim the GST credit.",
    kind: "currency",
    when: () => selectedAnswer("abnExpenses", "materials"),
  },
  {
    id: "abnPhoneCost",
    section: "abn",
    kicker: "Business phone",
    title: "What was the total phone and internet cost for the business-use period?",
    help: "TAX MATE will apply the business-use percentage next.",
    kind: "currency",
    when: () => selectedAnswer("abnExpenses", "phone"),
  },
  {
    id: "abnPhonePercent",
    section: "abn",
    kicker: "Business-use split",
    title: "What percentage was used for the ABN activity?",
    help: "Keep a representative record supporting the percentage.",
    kind: "number",
    suffix: "%",
    max: 100,
    when: () => selectedAnswer("abnExpenses", "phone"),
  },
  {
    id: "abnPlatformCost",
    section: "abn",
    kicker: "Platforms and software",
    title: "What was the deductible platform, commission, subscription or software cost?",
    help: "Use platform annual statements and invoices.",
    kind: "currency",
    when: () => selectedAnswer("abnExpenses", "platform"),
  },
  {
    id: "abnInsuranceCost",
    section: "abn",
    kicker: "Insurance and fees",
    title: "What did you pay for business insurance and professional fees?",
    help: "Capital or start-up costs can need different treatment.",
    kind: "currency",
    when: () => selectedAnswer("abnExpenses", "insurance"),
  },
  {
    id: "abnEquipmentCost",
    section: "abn",
    kicker: "Business equipment",
    title: "What did the business equipment or tool cost?",
    help: "TAX MATE needs the complete asset cost before applying business use.",
    kind: "currency",
    when: () => selectedAnswer("abnExpenses", "equipment"),
  },
  {
    id: "abnEquipmentPercent",
    section: "abn",
    kicker: "Business equipment",
    title: "What percentage of the equipment use was for the business?",
    help: "Private use must be removed.",
    kind: "number",
    suffix: "%",
    max: 100,
    when: () => selectedAnswer("abnExpenses", "equipment"),
  },
  {
    id: "abnSimplified",
    section: "abn",
    kicker: "Asset deduction method",
    title: "Is the business eligible and choosing to use simplified depreciation?",
    help: "Eligible small businesses may use the $20,000 instant asset write-off for qualifying 2025–26 assets.",
    kind: "choice",
    options: [
      ...yesNo,
      { value: "unsure", label: "I’m not sure", description: "Use decline in value provisionally and flag it" },
    ],
    when: () => selectedAnswer("abnExpenses", "equipment"),
    allowReview: true,
  },
  {
    id: "abnEquipmentLife",
    section: "abn",
    kicker: "Asset decline in value",
    title: "What effective life are you using for this business asset?",
    help: "TAX MATE uses prime-cost decline in value provisionally when simplified depreciation is not confirmed.",
    kind: "number",
    suffix: "years",
    min: 1,
    max: 100,
    when: () => selectedAnswer("abnExpenses", "equipment") && answer("abnSimplified") !== "yes",
    allowReview: true,
  },
  {
    id: "abnOtherCost",
    section: "abn",
    kicker: "Other business costs",
    title: "What was the deductible total for the other operating costs?",
    help: "Include only the business-use amount. Capital items, fines, income tax and private drawings do not belong here.",
    kind: "currency",
    when: () => selectedAnswer("abnExpenses", "other"),
  },
  {
    id: "abnLossClaimable",
    section: "abn",
    kicker: "Business loss",
    title: "Have you confirmed this business loss can be deducted this year?",
    help: "A loss may need to be deferred unless an exception applies or you meet an income requirement and one of the non-commercial-loss tests.",
    kind: "choice",
    options: [
      { value: "yes", label: "Yes, a test or exception applies", description: "Apply the loss in this preparation calculation" },
      { value: "no", label: "No", description: "Defer the loss" },
      { value: "unsure", label: "I’m not sure", description: "Defer it and flag the rules for review" },
    ],
    when: () => isYes("hasAbnIncome") && calculateAbn(calculateWorkDeductions()).net < 0,
    allowReview: true,
  },
  {
    id: "abnPaygInstalments",
    section: "abn",
    kicker: "Tax already paid",
    title: "Did you pay PAYG instalments toward the ABN income?",
    help: "Enter instalments already paid—not GST paid on a BAS.",
    kind: "currency",
    when: () => isYes("hasAbnIncome"),
  },
  {
    id: "hasInvestments",
    section: "investments",
    kicker: "Investment income",
    title: "Did you earn investment income or sell an investment?",
    help: "This includes bank interest, dividends, managed funds, rental property, shares or crypto.",
    kind: "choice",
    options: yesNo,
  },
  {
    id: "investmentTypes",
    section: "investments",
    kicker: "Investment types",
    title: "Which investment items applied?",
    help: "ATO pre-fill can help, but you remain responsible for checking it.",
    kind: "multi",
    options: [
      { value: "interest", label: "Bank interest", description: "Savings and term deposits" },
      { value: "dividends", label: "Dividends", description: "Including franking credits" },
      { value: "capital", label: "Shares or crypto sold", description: "Capital gain or loss event" },
      { value: "rental", label: "Rental property", description: "Net rental income or loss" },
      { value: "managed", label: "Managed funds", description: "Use the annual tax statement" },
    ],
    when: () => isYes("hasInvestments"),
  },
  {
    id: "interestIncome",
    section: "investments",
    kicker: "Bank interest",
    title: "What total bank interest did you earn?",
    help: "Check every bank account, including accounts with no TFN quoted.",
    kind: "currency",
    when: () => selectedAnswer("investmentTypes", "interest"),
  },
  {
    id: "dividendTaxableIncome",
    section: "investments",
    kicker: "Dividends",
    title: "What is the total taxable dividend amount including franking credits?",
    help: "Use your dividend statements or ATO pre-fill.",
    kind: "currency",
    when: () => selectedAnswer("investmentTypes", "dividends"),
  },
  {
    id: "frankingCredits",
    section: "investments",
    kicker: "Franking credits",
    title: "What franking credits are shown on the statements?",
    help: "These can become tax offsets after the dividend income is declared.",
    kind: "currency",
    when: () => selectedAnswer("investmentTypes", "dividends"),
  },
  {
    id: "netCapitalGain",
    section: "investments",
    kicker: "Capital gains",
    title: "What is the net capital gain after cost base, losses and any eligible discount?",
    help: "This prototype uses the amount you enter. Multiple parcels, crypto transactions and carried-forward losses need a complete CGT worksheet.",
    kind: "currency",
    when: () => selectedAnswer("investmentTypes", "capital"),
    allowReview: true,
  },
  {
    id: "rentalNetIncome",
    section: "investments",
    kicker: "Rental property",
    title: "What is your net rental income or loss?",
    help: "Enter a negative amount for a loss. Use your ownership share and a complete rental schedule.",
    kind: "signedCurrency",
    when: () => selectedAnswer("investmentTypes", "rental"),
    allowReview: true,
  },
  {
    id: "managedFundTaxableIncome",
    section: "investments",
    kicker: "Managed funds",
    title: "What taxable income is shown on the managed-fund tax statement?",
    help: "Use the tax-statement labels rather than the cash distribution received.",
    kind: "currency",
    when: () => selectedAnswer("investmentTypes", "managed"),
  },
  {
    id: "managedFundCredits",
    section: "investments",
    kicker: "Managed-fund credits",
    title: "What tax offsets or credits are shown on the managed-fund statement?",
    help: "TAX MATE adds these to the credits side of the calculation.",
    kind: "currency",
    when: () => selectedAnswer("investmentTypes", "managed"),
  },
  {
    id: "hasForeignIncome",
    section: "checks",
    kicker: "Foreign income",
    title: "Do you have foreign income that must be declared in this Australian return?",
    help: () => isYes("internationalStudent")
      ? "Temporary-resident rules may exclude some foreign income, while Australian residents generally declare worldwide income. Confirm what is taxable before entering it."
      : "Australian tax residents generally declare worldwide income, subject to temporary-resident and treaty rules.",
    kind: "choice",
    options: yesNo,
    allowReview: true,
  },
  {
    id: "foreignTaxableIncome",
    section: "checks",
    kicker: "Foreign taxable income",
    title: "What foreign-income amount have you confirmed is taxable in Australia?",
    help: "Convert it to Australian dollars using the applicable ATO conversion method.",
    kind: "currency",
    when: () => isYes("hasForeignIncome"),
    allowReview: true,
  },
  {
    id: "madeDonations",
    section: "checks",
    kicker: "Other deductions",
    title: "Did you make gifts or donations of at least $2?",
    help: "Only gifts to deductible gift recipients can qualify, and you cannot receive a material benefit.",
    kind: "choice",
    options: yesNo,
  },
  {
    id: "donationDgr",
    section: "checks",
    kicker: "Donation eligibility",
    title: "Was the organisation a deductible gift recipient and did you receive no material benefit?",
    help: "Raffle tickets, fundraising purchases and most crowdfunding payments are not deductible gifts.",
    kind: "choice",
    options: yesNo,
    when: () => isYes("madeDonations"),
  },
  {
    id: "donationAmount",
    section: "checks",
    kicker: "Eligible donations",
    title: "What is the total eligible donation amount?",
    help: "Keep the DGR receipts.",
    kind: "currency",
    when: () => isYes("donationDgr"),
  },
  {
    id: "paidTaxFees",
    section: "checks",
    kicker: "Managing tax affairs",
    title: "Did you pay a registered tax agent or eligible tax-preparation cost during 2025–26?",
    help: "The fee is generally claimed in the year you paid it, often for managing the previous return.",
    kind: "choice",
    options: yesNo,
  },
  {
    id: "taxFeeAmount",
    section: "checks",
    kicker: "Managing tax affairs",
    title: "How much eligible tax-affairs cost did you pay?",
    help: "Keep the invoice or receipt.",
    kind: "currency",
    when: () => isYes("paidTaxFees"),
  },
  {
    id: "paidPersonalSuper",
    section: "checks",
    kicker: "Personal super contributions",
    title: "Did you personally contribute to super and intend to claim a deduction?",
    help: "Do not include employer super or salary-sacrifice contributions.",
    kind: "choice",
    options: yesNo,
  },
  {
    id: "superNoticeAcknowledged",
    section: "checks",
    kicker: "Notice of intent",
    title: "Has your super fund acknowledged your valid notice of intent to claim?",
    help: "You need the fund’s written acknowledgment before lodging the return.",
    kind: "choice",
    options: [
      ...yesNo,
      { value: "unsure", label: "I’m not sure", description: "Do not apply it yet; flag it for review" },
    ],
    when: () => isYes("paidPersonalSuper"),
    allowReview: true,
  },
  {
    id: "personalSuperAmount",
    section: "checks",
    kicker: "Personal super deduction",
    title: "What deductible contribution amount did the fund acknowledge?",
    help: "The amount is still subject to contribution caps and eligibility rules.",
    kind: "currency",
    when: () => answer("superNoticeAcknowledged") === "yes",
  },
  {
    id: "paidIncomeProtection",
    section: "checks",
    kicker: "Income protection",
    title: "Did you personally pay income-protection premiums outside super?",
    help: "Only the portion covering loss of employment income may qualify. Life, trauma and capital-benefit cover is excluded.",
    kind: "choice",
    options: yesNo,
  },
  {
    id: "incomeProtectionAmount",
    section: "checks",
    kicker: "Income protection",
    title: "What eligible income-protection premium did you pay?",
    help: "Use the deductible component shown by your insurer.",
    kind: "currency",
    when: () => isYes("paidIncomeProtection"),
  },
  {
    id: "paidInvestmentExpenses",
    section: "checks",
    kicker: "Investment deductions",
    title: "Did you pay interest, account fees or advice costs directly related to earning assessable investment income?",
    help: "Do not include buying costs, capital advice or costs relating to tax-exempt income.",
    kind: "choice",
    options: yesNo,
    when: () => isYes("hasInvestments"),
  },
  {
    id: "investmentExpenseAmount",
    section: "checks",
    kicker: "Investment deductions",
    title: "What is the deductible investment-expense amount?",
    help: "Rental-property costs belong in the rental schedule, not here.",
    kind: "currency",
    when: () => isYes("paidInvestmentExpenses"),
  },
  {
    id: "medicareEntitlement",
    section: "checks",
    kicker: "Medicare levy",
    title: "Were you entitled to Medicare benefits during 2025–26?",
    help: () => isYes("internationalStudent")
      ? "Overseas Student Health Cover is not the same as Medicare entitlement."
      : "This affects possible full or partial Medicare levy exemptions.",
    kind: "choice",
    options: [
      { value: "yes", label: "Yes", description: "Apply the normal Medicare levy calculation" },
      { value: "no", label: "No", description: "Check for a Medicare Entitlement Statement" },
      { value: "unsure", label: "I’m not sure", description: "Flag this before lodging" },
    ],
    when: () => answer("taxResidency") !== "foreign",
    allowReview: true,
  },
  {
    id: "mlsFamily",
    section: "checks",
    kicker: "Medicare family threshold",
    title: "For Medicare levy surcharge purposes, did you have a spouse or dependant children?",
    help: "Family status changes the surcharge threshold. TAX MATE does not need their names.",
    kind: "choice",
    options: yesNo,
    when: () => answer("taxResidency") !== "foreign",
  },
  {
    id: "spouseMlsIncome",
    section: "checks",
    kicker: "Family income",
    title: "What was your spouse’s income for Medicare levy surcharge purposes?",
    help: "Use the spouse-income figure required by myTax, not merely taxable salary.",
    kind: "currency",
    when: () => isYes("mlsFamily"),
    allowReview: true,
  },
  {
    id: "dependantChildren",
    section: "checks",
    kicker: "Family threshold",
    title: "How many dependant children are included for the surcharge threshold?",
    help: "The family threshold increases for each child after the first.",
    kind: "number",
    suffix: "children",
    max: 20,
    when: () => isYes("mlsFamily"),
  },
  {
    id: "hasMes",
    section: "checks",
    kicker: "Medicare Entitlement Statement",
    title: "Have you received a Medicare Entitlement Statement for this financial year?",
    help: "Services Australia issues the MES showing the days you were not eligible for Medicare.",
    kind: "choice",
    options: yesNo,
    when: () => answer("medicareEntitlement") === "no",
    rule: "To claim the Medicare levy exemption because you were not entitled to Medicare, you generally need the MES before lodging.",
  },
  {
    id: "mesExemptDays",
    section: "checks",
    kicker: "MES exemption days",
    title: "How many full Medicare levy exemption days are shown?",
    help: "Enter the exact number from your statement, up to 365.",
    kind: "number",
    suffix: "days",
    max: 365,
    when: () => isYes("hasMes"),
  },
  {
    id: "hospitalCover",
    section: "checks",
    kicker: "Private hospital cover",
    title: "Did you and all dependants have appropriate Australian private patient hospital cover?",
    help: "OSHC and overseas visitor cover are generally not complying private patient hospital cover for this question.",
    kind: "choice",
    options: [
      { value: "full", label: "Yes, all year", description: "No Medicare levy surcharge for uncovered days" },
      { value: "partial", label: "Only part of the year", description: "Enter the covered days next" },
      { value: "none", label: "No", description: "MLS may apply above the income threshold" },
    ],
    when: () => {
      if (answer("taxResidency") === "foreign") return false;
      const ownIncome = estimatedIncomeBeforeDeductions();
      if (!isYes("mlsFamily")) return ownIncome > 101000;
      const threshold = 202000 + Math.max(0, numberAnswer("dependantChildren") - 1) * 1500;
      return ownIncome + numberAnswer("spouseMlsIncome") > threshold;
    },
  },
  {
    id: "hospitalCoverDays",
    section: "checks",
    kicker: "Hospital cover",
    title: "How many days did the appropriate hospital cover apply?",
    help: "Use your insurer’s statement and cover dates.",
    kind: "number",
    suffix: "days",
    max: 365,
    when: () => answer("hospitalCover") === "partial",
  },
  {
    id: "hasStudyLoan",
    section: "checks",
    kicker: "Study and training loans",
    title: "Did you have an Australian HELP, VSL, SSL, SFSS or AASL debt on 1 June 2026?",
    help: "This does not mean ordinary international student tuition or a private education loan.",
    kind: "choice",
    options: yesNo,
  },
  {
    id: "studyLoanBalance",
    section: "checks",
    kicker: "Study loan balance",
    title: "What was the remaining debt balance?",
    help: "TAX MATE uses it as the maximum compulsory repayment.",
    kind: "currency",
    when: () => isYes("hasStudyLoan"),
    allowReview: true,
  },
  {
    id: "helpOtherRepaymentIncome",
    section: "checks",
    kicker: "HELP repayment income",
    title: "What other repayment-income amounts apply?",
    help: "Add reportable fringe benefits, reportable employer super contributions and exempt foreign employment income. TAX MATE separately adds deductible personal super and any net rental loss.",
    kind: "currency",
    when: () => isYes("hasStudyLoan"),
    allowReview: true,
  },
  {
    id: "recordsReady",
    section: "checks",
    kicker: "Evidence check",
    title: "Do you have records supporting the income and deductions entered?",
    help: "Records may include receipts, bills, statements, diaries, kilometre calculations and laundry records.",
    kind: "choice",
    options: [
      { value: "yes", label: "Yes, my records are ready", description: "Mark the calculated deductions as supported" },
      { value: "some", label: "I have some records", description: "Show the missing-evidence warning" },
      { value: "no", label: "Not yet", description: "Keep the summary provisional" },
    ],
  },
];

function activeQuestions() {
  return questions.filter((question) => !question.when || question.when());
}

function currentQuestion() {
  const flow = activeQuestions();
  state.index = Math.max(0, Math.min(state.index, flow.length - 1));
  return flow[state.index];
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // The interview remains usable when local persistence is unavailable.
  }
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    state.answers = saved.answers || {};
    state.index = Number.isInteger(saved.index) ? saved.index : 0;
    state.summary = Boolean(saved.summary);
  } catch {
    // Ignore a damaged draft.
  }
}

function optionMarkup(question, option, multi = false) {
  const current = answer(question.id);
  const selected = multi
    ? Array.isArray(current) && current.includes(option.value)
    : current === option.value;
  return `
    <button
      class="choice-option ${selected ? "selected" : ""}"
      type="button"
      data-${multi ? "multi" : "choice"}-value="${option.value}"
    >
      <span class="choice-check">${selected ? "✓" : ""}</span>
      <span class="choice-copy">
        <strong>${option.label}</strong>
        <small>${option.description || ""}</small>
      </span>
    </button>
  `;
}

function renderAnswer(question) {
  const current = answer(question.id);

  if (question.kind === "choice") {
    els.answerArea.innerHTML = `<div class="choice-grid">${question.options
      .map((option) => optionMarkup(question, option))
      .join("")}</div>`;
    els.answerArea.querySelectorAll("[data-choice-value]").forEach((button) => {
      button.addEventListener("click", () => {
        state.answers[question.id] = button.dataset.choiceValue;
        saveState();
        renderAnswer(question);
        updateContinueState(question);
        updateCasePanel();
      });
    });
    return;
  }

  if (question.kind === "multi") {
    els.answerArea.innerHTML = `<div class="choice-grid">${question.options
      .map((option) => optionMarkup(question, option, true))
      .join("")}</div>`;
    els.answerArea.querySelectorAll("[data-multi-value]").forEach((button) => {
      button.addEventListener("click", () => {
        const values = Array.isArray(state.answers[question.id]) ? [...state.answers[question.id]] : [];
        const value = button.dataset.multiValue;
        const index = values.indexOf(value);
        if (index >= 0) values.splice(index, 1);
        else values.push(value);
        state.answers[question.id] = values;
        saveState();
        renderAnswer(question);
        updateContinueState(question);
        updateCasePanel();
      });
    });
    return;
  }

  if (question.kind === "currency" || question.kind === "signedCurrency") {
    const min = question.kind === "signedCurrency" ? -MAX_AMOUNT : 0;
    els.answerArea.innerHTML = `
      <div class="input-wrap">
        <label class="money-input">
          <span>$</span>
          <input
            data-answer-input
            type="number"
            min="${min}"
            max="${MAX_AMOUNT}"
            step="1"
            inputmode="decimal"
            value="${escapeHtml(current ?? "")}"
            placeholder="${question.placeholder || "0"}"
          />
        </label>
        <p class="input-hint">Enter the amount in Australian dollars.</p>
      </div>
    `;
  } else if (question.kind === "number") {
    els.answerArea.innerHTML = `
      <label class="number-with-suffix">
        <input
          data-answer-input
          type="number"
          min="${question.min ?? 0}"
          max="${question.max ?? MAX_AMOUNT}"
          step="1"
          inputmode="decimal"
          value="${escapeHtml(current ?? "")}"
          placeholder="0"
        />
        <span>${question.suffix || ""}</span>
      </label>
    `;
  } else {
    els.answerArea.innerHTML = `
      <div class="input-wrap">
        <input
          class="text-input"
          data-answer-input
          type="text"
          value="${escapeHtml(current ?? "")}"
          placeholder="${question.placeholder || ""}"
          autocomplete="off"
        />
      </div>
    `;
  }

  const input = els.answerArea.querySelector("[data-answer-input]");
  input.addEventListener("input", () => {
    state.answers[question.id] = input.value;
    saveState();
    updateContinueState(question);
    updateCasePanel();
  });
}

function hasValidAnswer(question) {
  const value = answer(question.id);
  if (value === "review") return true;
  if (question.kind === "multi") return Array.isArray(value) && value.length > 0;
  if (question.kind === "choice") return typeof value === "string" && value.length > 0;
  if (question.kind === "text") return typeof value === "string" && value.trim().length > 0;
  if (["currency", "signedCurrency", "number"].includes(question.kind)) {
    if (value === "" || value === undefined || value === null) return false;
    const number = Number(value);
    if (!Number.isFinite(number)) return false;
    if (question.min !== undefined && number < question.min) return false;
    if (question.max !== undefined && number > question.max) return false;
    return question.validate ? question.validate(value) : true;
  }
  return false;
}

function updateContinueState(question) {
  els.continueButton.disabled = !hasValidAnswer(question);
}

function updateJourney(section, summary = false) {
  const currentPosition = sectionOrder.indexOf(summary ? "summary" : section);
  els.journeySteps.forEach((step) => {
    const position = sectionOrder.indexOf(step.dataset.sectionNav);
    step.classList.toggle("active", position === currentPosition);
    step.classList.toggle("complete", position < currentPosition);
  });
}

function renderQuestion() {
  state.summary = false;
  els.interviewView.hidden = false;
  els.summaryView.hidden = true;
  const flow = activeQuestions();
  const question = currentQuestion();
  const percent = Math.round((state.index / flow.length) * 100);

  els.sectionLabel.textContent = sectionNames[question.section].toUpperCase();
  els.questionCount.textContent = `Question ${state.index + 1} of ${flow.length}`;
  els.progressBar.style.width = `${percent}%`;
  els.progressPercent.textContent = `${percent}%`;
  els.questionKicker.textContent = display(question.kicker);
  els.questionTitle.textContent = display(question.title);
  els.questionHelp.textContent = display(question.help);
  els.ruleBox.hidden = !question.rule;
  els.ruleText.textContent = question.rule ? display(question.rule) : "";
  els.backButton.hidden = state.index === 0;
  els.skipButton.hidden = !question.allowReview;
  els.continueButton.textContent = state.index === flow.length - 1 ? "Build my summary →" : "Continue →";
  renderAnswer(question);
  updateContinueState(question);
  updateJourney(question.section);
  updateCasePanel();
  saveState();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function calculateWorkDeductions() {
  const paygCarKm = isYes("workplaceTravel") && selectedAnswer("travelMode", "car")
    ? Math.min(CAR_KM_CAP, numberAnswer("workCarKm"))
    : 0;
  const d1 = paygCarKm * CAR_RATE;
  const d2 = isYes("workplaceTravel") && selectedAnswer("travelMode", "public")
    ? numberAnswer("workPublicTransport")
    : 0;
  const eligibleClothing = isYes("eligibleUniform") ? numberAnswer("uniformCost") : 0;
  const laundry = isYes("launderedUniform")
    ? Math.min(730, numberAnswer("workOnlyLoads")) + Math.min(
      Math.max(0, 730 - Math.min(730, numberAnswer("workOnlyLoads"))),
      numberAnswer("mixedLoads"),
    ) * 0.5
    : 0;
  const d3 = eligibleClothing + laundry;
  const d4 = isYes("educationCurrentRole") ? numberAnswer("educationCost") : 0;

  const wfh = isYes("workedFromHome")
    ? Math.min(8760, numberAnswer("wfhHours")) * WFH_RATE
    : 0;
  const phone = isYes("workPhone") && !isYes("workedFromHome")
    ? numberAnswer("phoneAnnualCost") * Math.min(100, numberAnswer("phoneWorkPercent")) / 100
    : 0;
  const toolCost = isYes("boughtTools") ? numberAnswer("toolCost") : 0;
  const toolUse = Math.min(100, numberAnswer("toolWorkPercent")) / 100;
  const toolLife = numberAnswer("toolLife");
  const tools = toolCost <= 300
    ? toolCost * toolUse
    : toolLife > 0
      ? (toolCost / toolLife) * toolUse
      : 0;
  const union = isYes("unionFees") ? numberAnswer("unionFeeAmount") : 0;
  const overtime = isYes("overtimeAllowance") ? numberAnswer("overtimeMealCost") : 0;
  const sun = isYes("sunProtection") ? numberAnswer("sunProtectionCost") : 0;
  const subscriptions = isYes("workSubscriptions") ? numberAnswer("subscriptionCost") : 0;
  const d5 = phone + tools + union + wfh + overtime + sun + subscriptions;

  return {
    d1,
    d2,
    d3,
    d4,
    d5,
    total: d1 + d2 + d3 + d4 + d5,
    details: [
      { label: "Work-related car expenses", amount: d1, code: "D1" },
      { label: "Work-related travel expenses", amount: d2, code: "D2" },
      { label: "Clothing, laundry and dry-cleaning", amount: d3, code: "D3" },
      { label: "Work-related self-education", amount: d4, code: "D4" },
      { label: "Other work-related expenses", amount: d5, code: "D5" },
    ].filter((item) => item.amount > 0),
  };
}

function calculateAbn(work) {
  if (!isYes("hasAbnIncome")) {
    return { gross: 0, expenses: 0, net: 0, appliedExpenses: 0, details: [] };
  }

  const gross = numberAnswer("abnGrossIncome");
  const sameCar = isYes("sameCar");
  const paygKm = selectedAnswer("travelMode", "car") ? Math.min(CAR_KM_CAP, numberAnswer("workCarKm")) : 0;
  const remainingKm = sameCar ? Math.max(0, CAR_KM_CAP - paygKm) : CAR_KM_CAP;
  const abnCarKm = selectedAnswer("abnExpenses", "car")
    ? Math.min(remainingKm, numberAnswer("abnCarKm"))
    : 0;
  const car = abnCarKm * CAR_RATE;
  const materials = selectedAnswer("abnExpenses", "materials") ? numberAnswer("abnMaterialsCost") : 0;
  const phone = selectedAnswer("abnExpenses", "phone")
    ? numberAnswer("abnPhoneCost") * Math.min(100, numberAnswer("abnPhonePercent")) / 100
    : 0;
  const platform = selectedAnswer("abnExpenses", "platform") ? numberAnswer("abnPlatformCost") : 0;
  const insurance = selectedAnswer("abnExpenses", "insurance") ? numberAnswer("abnInsuranceCost") : 0;
  const other = selectedAnswer("abnExpenses", "other") ? numberAnswer("abnOtherCost") : 0;

  const assetCost = selectedAnswer("abnExpenses", "equipment") ? numberAnswer("abnEquipmentCost") : 0;
  const assetUse = Math.min(100, numberAnswer("abnEquipmentPercent")) / 100;
  let equipment = 0;
  if (assetCost > 0 && answer("abnSimplified") === "yes") {
    equipment = assetCost < 20000 ? assetCost * assetUse : assetCost * assetUse * 0.15;
  } else if (assetCost > 0 && numberAnswer("abnEquipmentLife") > 0) {
    equipment = (assetCost / numberAnswer("abnEquipmentLife")) * assetUse;
  }

  const details = [
    { label: "Business car expenses", amount: car },
    { label: "Materials, stock and consumables", amount: materials },
    { label: "Business phone and internet", amount: phone },
    { label: "Platform, commission and software fees", amount: platform },
    { label: "Insurance and professional fees", amount: insurance },
    { label: "Equipment deduction", amount: equipment },
    { label: "Other business operating costs", amount: other },
  ].filter((item) => item.amount > 0);
  const expenses = details.reduce((sum, item) => sum + item.amount, 0);
  const net = gross - expenses;
  const appliedExpenses = net >= 0 || answer("abnLossClaimable") === "yes"
    ? expenses
    : gross;

  return { gross, expenses, net, appliedExpenses, details, work };
}

function residentIncomeTax(income) {
  const taxable = Math.floor(Math.max(0, income));
  if (taxable <= 18200) return 0;
  if (taxable <= 45000) return (taxable - 18200) * 0.16;
  if (taxable <= 135000) return 4288 + (taxable - 45000) * 0.3;
  if (taxable <= 190000) return 31288 + (taxable - 135000) * 0.37;
  return 51638 + (taxable - 190000) * 0.45;
}

function foreignIncomeTax(income) {
  const taxable = Math.floor(Math.max(0, income));
  if (taxable <= 135000) return taxable * 0.3;
  if (taxable <= 190000) return 40500 + (taxable - 135000) * 0.37;
  return 60850 + (taxable - 190000) * 0.45;
}

function lowIncomeTaxOffset(taxableIncome) {
  if (answer("taxResidency") === "foreign") return 0;
  if (taxableIncome <= 37500) return 700;
  if (taxableIncome <= 45000) return Math.max(0, 700 - (taxableIncome - 37500) * 0.05);
  if (taxableIncome <= 66667) return Math.max(0, 325 - (taxableIncome - 45000) * 0.015);
  return 0;
}

function medicareLevy(taxableIncome) {
  if (answer("taxResidency") === "foreign") return 0;
  const standard = taxableIncome <= MEDICARE_LOW_INCOME
    ? 0
    : Math.min(taxableIncome * 0.02, (taxableIncome - MEDICARE_LOW_INCOME) * 0.1);
  if (answer("medicareEntitlement") === "no" && isYes("hasMes")) {
    const exemptDays = Math.min(365, numberAnswer("mesExemptDays"));
    return standard * ((365 - exemptDays) / 365);
  }
  return standard;
}

function medicareSurcharge(taxableIncome) {
  if (answer("taxResidency") === "foreign") return 0;
  if (answer("medicareEntitlement") === "no" && isYes("hasMes") && numberAnswer("mesExemptDays") >= 365) return 0;
  const ownIncome = taxableIncome;
  const familyAddition = Math.max(0, numberAnswer("dependantChildren") - 1) * 1500;
  const income = isYes("mlsFamily")
    ? ownIncome + numberAnswer("spouseMlsIncome")
    : ownIncome;
  const tier1 = isYes("mlsFamily") ? 202000 + familyAddition : 101000;
  const tier2 = isYes("mlsFamily") ? 236000 + familyAddition : 118000;
  const tier3 = isYes("mlsFamily") ? 316000 + familyAddition : 158000;
  let rate = 0;
  if (income > tier1 && income <= tier2) rate = 0.01;
  else if (income > tier2 && income <= tier3) rate = 0.0125;
  else if (income > tier3) rate = 0.015;
  if (rate === 0 || answer("hospitalCover") === "full") return 0;
  const coveredDays = answer("hospitalCover") === "partial"
    ? Math.min(365, numberAnswer("hospitalCoverDays"))
    : 0;
  return ownIncome * rate * ((365 - coveredDays) / 365);
}

function studyLoanRepayment(taxableIncome, personalSuper) {
  if (!isYes("hasStudyLoan")) return 0;
  const rentalLoss = Math.max(0, -numberAnswer("rentalNetIncome", true));
  const repaymentIncome = taxableIncome
    + rentalLoss
    + personalSuper
    + numberAnswer("helpOtherRepaymentIncome");
  let repayment = 0;
  if (repaymentIncome <= 67000) repayment = 0;
  else if (repaymentIncome <= 125000) repayment = (repaymentIncome - 67000) * 0.15;
  else if (repaymentIncome <= 179285) repayment = 8700 + (repaymentIncome - 125000) * 0.17;
  else repayment = repaymentIncome * 0.1;
  const balance = numberAnswer("studyLoanBalance");
  return balance > 0 ? Math.min(balance, repayment) : repayment;
}

function calculateReturn() {
  const work = calculateWorkDeductions();
  const abn = calculateAbn(work);
  const employmentIncome = numberAnswer("salaryIncome")
    + numberAnswer("otherSalaryIncome")
    + numberAnswer("allowanceIncome");
  const investmentIncome = isYes("hasInvestments")
    ? numberAnswer("interestIncome")
      + numberAnswer("dividendTaxableIncome")
      + numberAnswer("netCapitalGain")
      + numberAnswer("rentalNetIncome", true)
      + numberAnswer("managedFundTaxableIncome")
    : 0;
  const foreignIncome = isYes("hasForeignIncome") ? numberAnswer("foreignTaxableIncome") : 0;
  const donationsEntered = isYes("donationDgr") ? numberAnswer("donationAmount") : 0;
  const taxFees = isYes("paidTaxFees") ? numberAnswer("taxFeeAmount") : 0;
  const personalSuperEntered = answer("superNoticeAcknowledged") === "yes"
    ? numberAnswer("personalSuperAmount")
    : 0;
  const incomeProtection = isYes("paidIncomeProtection")
    ? numberAnswer("incomeProtectionAmount")
    : 0;
  const investmentExpenses = isYes("paidInvestmentExpenses")
    ? numberAnswer("investmentExpenseAmount")
    : 0;
  const assessableIncome = Math.max(0, employmentIncome + investmentIncome + foreignIncome + abn.gross);
  const incomeAfterGeneralDeductions = Math.max(
    0,
    assessableIncome - work.total - abn.appliedExpenses - taxFees - incomeProtection - investmentExpenses,
  );
  const personalSuper = Math.min(personalSuperEntered, incomeAfterGeneralDeductions);
  const donations = Math.min(donationsEntered, Math.max(0, incomeAfterGeneralDeductions - personalSuper));
  const otherDeductions = donations + taxFees + personalSuper + incomeProtection + investmentExpenses;
  const taxableIncome = Math.max(
    0,
    Math.floor(assessableIncome - work.total - otherDeductions - abn.appliedExpenses),
  );

  const incomeTax = answer("taxResidency") === "foreign"
    ? foreignIncomeTax(taxableIncome)
    : residentIncomeTax(taxableIncome);
  const lito = Math.min(incomeTax, lowIncomeTaxOffset(taxableIncome));
  const taxAfterLito = Math.max(0, incomeTax - lito);
  const smallBusinessOffset = answer("smallBusinessOffsetEligible") === "yes" && abn.net > 0
    ? Math.min(
      1000,
      taxAfterLito,
      incomeTax * Math.min(1, abn.net / Math.max(1, taxableIncome)) * 0.16,
    )
    : 0;
  const taxAfterOffsets = Math.max(0, taxAfterLito - smallBusinessOffset);
  const medicare = medicareLevy(taxableIncome);
  const mls = medicareSurcharge(taxableIncome);
  const help = studyLoanRepayment(taxableIncome, personalSuper);
  const totalLiability = taxAfterOffsets + medicare + mls + help;
  const credits = numberAnswer("taxWithheld")
    + numberAnswer("otherTaxWithheld")
    + numberAnswer("frankingCredits")
    + numberAnswer("managedFundCredits")
    + numberAnswer("abnPaygInstalments");
  const outcome = credits - totalLiability;

  return {
    work,
    abn,
    employmentIncome,
    investmentIncome,
    foreignIncome,
    donationsEntered,
    donations,
    taxFees,
    personalSuperEntered,
    personalSuper,
    incomeProtection,
    investmentExpenses,
    otherDeductions,
    assessableIncome,
    taxableIncome,
    incomeTax,
    lito,
    smallBusinessOffset,
    medicare,
    mls,
    help,
    totalLiability,
    credits,
    outcome,
  };
}

function liabilityAtTaxableIncome(taxableIncome, result) {
  const taxable = Math.max(0, Math.floor(taxableIncome));
  const incomeTax = answer("taxResidency") === "foreign"
    ? foreignIncomeTax(taxable)
    : residentIncomeTax(taxable);
  const lito = Math.min(incomeTax, lowIncomeTaxOffset(taxable));
  const taxAfterLito = Math.max(0, incomeTax - lito);
  const smallBusinessOffset = answer("smallBusinessOffsetEligible") === "yes" && result.abn.net > 0
    ? Math.min(
      1000,
      taxAfterLito,
      incomeTax * Math.min(1, result.abn.net / Math.max(1, taxable)) * 0.16,
    )
    : 0;
  const taxAfterOffsets = Math.max(0, taxAfterLito - smallBusinessOffset);
  const medicare = medicareLevy(taxable);
  const mls = medicareSurcharge(taxable);
  const help = studyLoanRepayment(taxable, result.personalSuper);
  return {
    incomeTax,
    lito,
    smallBusinessOffset,
    taxAfterOffsets,
    medicare,
    mls,
    help,
    totalLiability: taxAfterOffsets + medicare + mls + help,
  };
}

function additionalDeductionToBreakEven(result) {
  if (result.outcome >= 0 || result.taxableIncome <= 0) return 0;
  const zeroIncomeLiability = liabilityAtTaxableIncome(0, result).totalLiability;
  if (zeroIncomeLiability > result.credits) return result.taxableIncome;

  let affordableIncome = 0;
  let unaffordableIncome = result.taxableIncome;
  for (let index = 0; index < 50; index += 1) {
    const midpoint = (affordableIncome + unaffordableIncome) / 2;
    if (liabilityAtTaxableIncome(midpoint, result).totalLiability <= result.credits) {
      affordableIncome = midpoint;
    } else {
      unaffordableIncome = midpoint;
    }
  }
  return Math.max(0, Math.ceil(result.taxableIncome - affordableIncome));
}

function updateCasePanel() {
  const result = calculateReturn();
  els.caseName.textContent = answer("fullName") || "New return";
  const profileParts = [
    answer("occupation") ? occupationProfile().short : "",
    isYes("internationalStudent") ? "International student" : "",
  ].filter(Boolean);
  els.caseProfile.textContent = profileParts.join(" · ") || "We’ll build this as you answer.";
  els.liveDeductions.textContent = formatMoney(result.work.total + result.otherDeductions + result.abn.expenses);
  els.incomeStatus.textContent = answer("salaryIncome") !== undefined ? formatMoney(result.employmentIncome) : "Not started";
  els.workStatus.textContent = answer("occupation") ? occupationProfile().short : "Not selected";
  els.abnStatus.textContent = answer("hasAbnIncome") === "no"
    ? "Skipped"
    : isYes("hasAbnIncome")
      ? formatMoney(result.abn.net)
      : "Waiting";
  els.investmentStatus.textContent = answer("hasInvestments") === "no"
    ? "Skipped"
    : isYes("hasInvestments")
      ? formatMoney(result.investmentIncome)
      : "Waiting";

  const found = [
    ...result.work.details,
    ...(result.donations > 0 ? [{ label: "Gifts and donations", amount: result.donations }] : []),
    ...(result.taxFees > 0 ? [{ label: "Managing tax affairs", amount: result.taxFees }] : []),
    ...(result.personalSuper > 0 ? [{ label: "Personal super contributions", amount: result.personalSuper }] : []),
    ...(result.incomeProtection > 0 ? [{ label: "Income protection", amount: result.incomeProtection }] : []),
    ...(result.investmentExpenses > 0 ? [{ label: "Investment expenses", amount: result.investmentExpenses }] : []),
    ...result.abn.details,
  ];
  els.foundList.innerHTML = found.length
    ? found.slice(0, 7).map((item) => `
      <div class="found-item"><span>${item.label}</span><strong>${formatMoney(item.amount)}</strong></div>
    `).join("")
    : `<p>Answer the questions and eligible items will appear here.</p>`;
}

function renderResultExplanation(result) {
  const refund = result.outcome >= 0;
  const incomeTaxAfterOffsets = Math.max(
    0,
    result.incomeTax - result.lito - result.smallBusinessOffset,
  );
  const resultLabel = refund ? "Calculated refund" : "Calculated amount still payable";
  const resultAmount = formatMoney(Math.abs(result.outcome));

  const lines = [
    { label: "Income tax before offsets", amount: result.incomeTax },
    ...(result.lito > 0 ? [{ label: "Less low income tax offset", amount: -result.lito }] : []),
    ...(result.smallBusinessOffset > 0
      ? [{ label: "Less small business tax offset", amount: -result.smallBusinessOffset }]
      : []),
    { label: "Income tax after offsets", amount: incomeTaxAfterOffsets },
    { label: "Medicare levy", amount: result.medicare },
    ...(result.mls > 0 ? [{ label: "Medicare levy surcharge", amount: result.mls }] : []),
    ...(result.help > 0 ? [{ label: "Study-loan compulsory repayment", amount: result.help }] : []),
  ];

  els.taxBreakdown.innerHTML = `
    ${lines.map((line) => `
      <div class="tax-line">
        <span>${line.label}</span>
        <strong>${line.amount < 0 ? "−" : ""}${formatMoney(Math.abs(line.amount))}</strong>
      </div>
    `).join("")}
    <div class="tax-line total"><span>Total tax and repayments</span><strong>${formatMoney(result.totalLiability)}</strong></div>
    <div class="tax-line"><span>Less tax withheld and credits</span><strong>−${formatMoney(result.credits)}</strong></div>
    <div class="tax-line result"><span>${resultLabel}</span><strong>${resultAmount}</strong></div>
  `;

  const totalDeductions = result.work.total + result.otherDeductions + result.abn.appliedExpenses;
  const taxableBeforeDeductions = Math.max(
    result.taxableIncome,
    Math.floor(result.taxableIncome + totalDeductions),
  );
  const liabilityBeforeDeductions = liabilityAtTaxableIncome(taxableBeforeDeductions, result);
  const taxSaving = Math.max(
    0,
    liabilityBeforeDeductions.totalLiability
      - liabilityBeforeDeductions.help
      - (result.totalLiability - result.help),
  );
  const extraDeduction = additionalDeductionToBreakEven(result);
  const maximiserItems = [];

  if (totalDeductions > 0) {
    maximiserItems.push(
      `Your <strong>${formatMoney(totalDeductions)}</strong> accepted deductions already reduced estimated income tax and Medicare by about <strong>${formatMoney(taxSaving)}</strong>.`,
    );
  }
  maximiserItems.push(
    "Check that every employer’s PAYG withholding, ABN PAYG instalment, franking credit and managed-fund credit has been entered.",
  );
  if (!refund && extraDeduction > 0) {
    maximiserItems.push(
      `To reach roughly $0 payable using deductions alone, you would need about <strong>${formatMoney(extraDeduction)}</strong> more genuine, supported deductions.`,
    );
  }
  if (isYes("internationalStudent") && answer("medicareEntitlement") === "no" && !isYes("hasMes")) {
    maximiserItems.push(
      `High-impact eligibility check: a full-year Medicare levy exemption would reduce this calculation by up to <strong>${formatMoney(result.medicare)}</strong>, but only if Services Australia issues the required Medicare Entitlement Statement.`,
    );
  }

  els.maximiserPanel.innerHTML = `
    <h4>Maximise it lawfully</h4>
    <ul>${maximiserItems.map((item) => `<li>${item}</li>`).join("")}</ul>
    <p class="maximiser-alert"><strong>Important:</strong> a $1 deduction does not produce a $1 refund. It reduces taxable income, so the cash benefit is only the tax saved at the applicable rates. Never invent or inflate an expense.</p>
  `;
}

function myTaxEntries(result) {
  const entries = [
    {
      show: result.employmentIncome > 0,
      title: "Salary, wages, allowances, tips and bonuses",
      description: `Gross employment income ${formatMoney(result.employmentIncome)} · PAYG withheld ${formatMoney(numberAnswer("taxWithheld") + numberAnswer("otherTaxWithheld"))}`,
      amount: result.employmentIncome,
      path: "Prepare return → Income statements and payment summaries",
    },
    ...result.work.details.map((item) => ({
      show: true,
      title: `${item.code} — ${item.label}`,
      description: "Enter the calculated work-related amount and keep the supporting records.",
      amount: item.amount,
      path: "Personalise return → Deductions → Work-related expenses",
    })),
    {
      show: result.donations > 0,
      title: "Gifts or donations",
      description: "Eligible gifts to deductible gift recipients.",
      amount: result.donations,
      path: "Prepare return → Deductions → Gifts or donations",
    },
    {
      show: result.taxFees > 0,
      title: "Cost of managing tax affairs",
      description: "Eligible tax-agent or tax-preparation costs paid during the year.",
      amount: result.taxFees,
      path: "Prepare return → Deductions → Cost of managing tax affairs",
    },
    {
      show: result.personalSuper > 0,
      title: "Personal super contributions",
      description: "Enter only the acknowledged notice-of-intent amount.",
      amount: result.personalSuper,
      path: "Prepare return → Deductions → Personal super contributions",
    },
    {
      show: result.incomeProtection > 0,
      title: "Income protection insurance",
      description: "Eligible premium component paid outside super.",
      amount: result.incomeProtection,
      path: "Prepare return → Deductions → Other deductions",
    },
    {
      show: result.investmentExpenses > 0,
      title: "Interest and dividend deductions",
      description: "Costs directly related to earning assessable investment income.",
      amount: result.investmentExpenses,
      path: "Prepare return → Deductions → Interest and dividend deductions",
    },
    {
      show: isYes("hasAbnIncome"),
      title: "Business / sole trader income or loss",
      description: `Gross income ${formatMoney(result.abn.gross)} · expenses ${formatMoney(result.abn.expenses)} · net ${formatMoney(result.abn.net)}`,
      amount: result.abn.net,
      path: "Personalise return → Sole trader/business income → Business and professional items",
    },
    {
      show: result.smallBusinessOffset > 0,
      title: "Small business income tax offset",
      description: `ATO-calculated non-refundable offset from the business labels: ${formatMoney(result.smallBusinessOffset)} in this preparation calculation.`,
      amount: result.smallBusinessOffset,
      path: "Business and professional items → Net small business income",
    },
    {
      show: selectedAnswer("investmentTypes", "interest"),
      title: "Interest",
      description: "Check the ATO pre-fill against all bank accounts.",
      amount: numberAnswer("interestIncome"),
      path: "Prepare return → Australian interest",
    },
    {
      show: selectedAnswer("investmentTypes", "dividends"),
      title: "Dividends",
      description: `Taxable dividend amount with franking credits. Franking credit entered separately: ${formatMoney(numberAnswer("frankingCredits"))}.`,
      amount: numberAnswer("dividendTaxableIncome"),
      path: "Prepare return → Dividends",
    },
    {
      show: selectedAnswer("investmentTypes", "capital"),
      title: "Capital gains or losses",
      description: "Enter the net capital gain and any carried-forward capital losses in the relevant fields.",
      amount: numberAnswer("netCapitalGain"),
      path: "Personalise return → Capital gains or losses",
    },
    {
      show: selectedAnswer("investmentTypes", "rental"),
      title: "Australian rental property",
      description: "Complete the rental schedule using your ownership share, income and expense categories.",
      amount: numberAnswer("rentalNetIncome", true),
      path: "Personalise return → Rent",
    },
    {
      show: selectedAnswer("investmentTypes", "managed"),
      title: "Managed funds",
      description: "Copy each label from the annual tax statement rather than entering only the cash distribution.",
      amount: numberAnswer("managedFundTaxableIncome"),
      path: "Prepare return → Managed fund distributions",
    },
    {
      show: isYes("hasForeignIncome"),
      title: "Foreign income",
      description: "Use the applicable foreign-income section and any foreign income tax offset information.",
      amount: numberAnswer("foreignTaxableIncome"),
      path: "Personalise return → Foreign income, assets and entities",
    },
    {
      show: answer("medicareEntitlement") === "no" && isYes("hasMes"),
      title: "Medicare levy exemption",
      description: `${Math.min(365, numberAnswer("mesExemptDays"))} full exemption days from the Medicare Entitlement Statement.`,
      amountLabel: `${Math.min(365, numberAnswer("mesExemptDays"))} days`,
      path: "Prepare return → Medicare and private health insurance → Medicare levy exemption",
    },
  ];
  return entries.filter((entry) => entry.show);
}

function buildReviewItems(result) {
  const items = [];
  if (answer("taxResidency") === "unsure" || answer("taxResidency") === "review") {
    items.push("Confirm your Australian tax-residency status using the ATO residency tool before lodging.");
  }
  if (isYes("internationalStudent") && answer("courseDuration") === "over6" && answer("taxResidency") === "resident") {
    items.push("International-student resident treatment is being used. Confirm that your living pattern and complete circumstances support it.");
  }
  if (answer("medicareEntitlement") === "no" && !isYes("hasMes")) {
    items.push("If you intend to claim a Medicare levy exemption, obtain a Medicare Entitlement Statement from Services Australia before lodging.");
  }
  if (isYes("internationalStudent") && estimatedIncomeBeforeDeductions() > 101000 && answer("hospitalCover") !== "full") {
    items.push("OSHC is generally not appropriate private patient hospital cover for the Medicare levy surcharge. Confirm your cover and exemption days.");
  }
  if (numberAnswer("toolCost") > 300) {
    items.push("Confirm the employee asset’s ATO effective life, purchase date and decline-in-value method.");
  }
  if (numberAnswer("toolCost") > 300 && numberAnswer("toolLife") === 0) {
    items.push("No employee decline-in-value deduction has been applied until an effective life is entered.");
  }
  if (answer("abnIsPsi") === "yes" || answer("abnIsPsi") === "unsure" || answer("abnIsPsi") === "review") {
    items.push("Complete the ATO personal services income tests before relying on the ABN expense result.");
  }
  if (isYes("gstRegistered")) {
    items.push("Confirm ABN income and expenses exclude GST collected and claimable GST credits.");
  }
  if (numberAnswer("abnEquipmentCost") > 0 && answer("abnSimplified") !== "yes" && numberAnswer("abnEquipmentLife") === 0) {
    items.push("No business equipment decline-in-value deduction has been applied until an effective life is entered.");
  }
  if (["unsure", "review"].includes(answer("smallBusinessOffsetEligible"))) {
    items.push("Confirm small-business-offset eligibility. TAX MATE has not applied the offset.");
  }
  if (result.abn.net < 0 && answer("abnLossClaimable") !== "yes") {
    items.push(`${formatMoney(Math.abs(result.abn.net))} is shown as a deferred business loss until the non-commercial-loss tests are confirmed.`);
  }
  if (result.abn.net < 0 && answer("abnLossClaimable") === "yes") {
    items.push("Keep evidence for the non-commercial-loss test or exception used to deduct the current-year business loss.");
  }
  if (selectedAnswer("investmentTypes", "capital")) {
    items.push("Keep a CGT worksheet supporting cost base, acquisition dates, proceeds, losses and any discount.");
  }
  if (selectedAnswer("investmentTypes", "rental") || selectedAnswer("investmentTypes", "managed")) {
    items.push("Use the full rental or managed-fund schedule in myTax; the summary amount alone may not populate every required label.");
  }
  if (isYes("hasForeignIncome")) {
    items.push("Confirm temporary-resident, treaty, currency-conversion and foreign-tax-offset treatment.");
  }
  if (isYes("mlsFamily")) {
    items.push("myTax will test the Medicare levy family reduction using your spouse and dependant details; this prototype uses the individual levy calculation.");
  }
  if (result.personalSuperEntered > result.personalSuper) {
    items.push("The personal super deduction was capped so it did not create or increase a tax loss.");
  }
  if (result.donationsEntered > result.donations) {
    items.push("The donation deduction was capped so it did not create or increase a tax loss.");
  }
  if (answer("superNoticeAcknowledged") !== "yes" && isYes("paidPersonalSuper")) {
    items.push("Do not claim personal super until the fund acknowledges a valid notice of intent.");
  }
  if (answer("recordsReady") !== "yes") {
    items.push("Some supporting records are missing. Do not lodge a claim until you can explain how it was calculated.");
  }
  items.push("Ordinary travel from home to your usual workplace, everyday clothing, ordinary meals and reimbursed costs have been excluded.");
  return items;
}

function renderSummary() {
  state.summary = true;
  els.interviewView.hidden = true;
  els.summaryView.hidden = false;
  const result = calculateReturn();
  const entries = myTaxEntries(result);
  const refund = result.outcome >= 0;

  els.sectionLabel.textContent = "MYTAX GUIDE";
  els.questionCount.textContent = "Interview complete";
  els.progressBar.style.width = "100%";
  els.progressPercent.textContent = "100%";
  els.summaryTitle.textContent = `${answer("fullName") || "Your"} return is mapped.`;
  els.outcomeCard.classList.toggle("bill", !refund);
  els.outcomeType.textContent = refund ? "Calculated refund" : "You may need to pay";
  els.outcomeAmount.textContent = formatMoney(Math.abs(result.outcome));
  els.outcomeCaption.textContent = refund
    ? `${formatMoney(result.credits)} tax withheld and credits minus ${formatMoney(result.totalLiability)} calculated tax and repayments.`
    : `${formatMoney(result.totalLiability)} calculated tax and repayments minus ${formatMoney(result.credits)} already withheld and credited. This is not a refund.`;
  els.taxableIncome.textContent = formatMoney(result.taxableIncome);
  els.workDeductionTotal.textContent = formatMoney(result.work.total + result.otherDeductions);
  els.abnNetResult.textContent = formatMoney(result.abn.net);
  els.creditsTotal.textContent = formatMoney(result.credits);
  renderResultExplanation(result);
  els.entryCount.textContent = `${entries.length} ${entries.length === 1 ? "entry" : "entries"}`;

  els.atoEntryMap.innerHTML = entries.length
    ? entries.map((entry) => `
      <article class="entry-item">
        <div class="entry-item-top">
          <div><strong>${entry.title}</strong><small>${entry.description}</small></div>
          <span class="entry-amount">${entry.amountLabel || formatMoney(entry.amount)}</span>
        </div>
        <span class="entry-path">${entry.path}</span>
      </article>
    `).join("")
    : `<article class="entry-item"><strong>No return entries captured yet.</strong></article>`;

  const deductionLines = [
    ...result.work.details,
    ...result.abn.details,
    ...(result.donations > 0 ? [{ label: "Gifts and donations", amount: result.donations }] : []),
    ...(result.taxFees > 0 ? [{ label: "Managing tax affairs", amount: result.taxFees }] : []),
    ...(result.personalSuper > 0 ? [{ label: "Personal super contributions", amount: result.personalSuper }] : []),
    ...(result.incomeProtection > 0 ? [{ label: "Income protection", amount: result.incomeProtection }] : []),
    ...(result.investmentExpenses > 0 ? [{ label: "Investment expenses", amount: result.investmentExpenses }] : []),
  ];
  els.deductionBreakdown.innerHTML = deductionLines.length
    ? deductionLines.map((item) => `
      <div class="deduction-line"><span>${item.label}</span><strong>${formatMoney(item.amount)}</strong></div>
    `).join("")
    : `<div class="deduction-line"><span>No supported deductions were entered.</span><strong>$0</strong></div>`;

  const reviews = buildReviewItems(result);
  els.reviewList.innerHTML = reviews.map((item, index) => `
    <div class="review-item">
      <span class="review-dot ${index === reviews.length - 1 && answer("recordsReady") === "yes" ? "good" : ""}"></span>
      <p>${item}</p>
    </div>
  `).join("");

  updateJourney("summary", true);
  updateCasePanel();
  saveState();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

els.continueButton.addEventListener("click", () => {
  const flow = activeQuestions();
  const question = currentQuestion();
  if (!hasValidAnswer(question)) return;
  if (state.index >= flow.length - 1) {
    renderSummary();
    return;
  }
  state.index += 1;
  renderQuestion();
});

els.backButton.addEventListener("click", () => {
  if (state.index <= 0) return;
  state.index -= 1;
  renderQuestion();
});

els.skipButton.addEventListener("click", () => {
  const flow = activeQuestions();
  const question = currentQuestion();
  state.answers[question.id] = "review";
  if (state.index >= flow.length - 1) renderSummary();
  else {
    state.index += 1;
    renderQuestion();
  }
});

els.printButton.addEventListener("click", () => window.print());

els.editAnswersButton.addEventListener("click", () => {
  state.summary = false;
  state.index = 0;
  renderQuestion();
});

els.startOverButton.addEventListener("click", () => {
  state.answers = {};
  state.index = 0;
  state.summary = false;
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage restrictions.
  }
  renderQuestion();
});

loadState();
updateCasePanel();
if (state.summary) renderSummary();
else renderQuestion();
