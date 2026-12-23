export type GuideSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  formula?: string;
  table?: { label: string; value: string }[];
};

export type MortgageGuide = {
  slug: string;
  title: string;
  description: string;
  h1: string;
  lead: string;
  sections: GuideSection[];
  faqs: { question: string; answer: string }[];
  calculator: { href: string; label: string };
  sources: { label: string; url: string }[];
};

export const mortgageGuides: MortgageGuide[] = [
  {
    slug: "how-mortgage-payments-are-calculated",
    title: "How Mortgage Payments Are Calculated | US Mortgage Calculator",
    description: "Learn how fixed-rate mortgage principal and interest are calculated, what changes the payment, and how taxes and insurance affect your monthly housing cost.",
    h1: "How Are Monthly Mortgage Payments Calculated?",
    lead: "A mortgage payment estimate starts with the loan amount, interest rate, and repayment term. Your full monthly housing cost may also include property taxes, homeowners insurance, mortgage insurance, and HOA dues.",
    sections: [
      {
        heading: "The principal-and-interest formula",
        paragraphs: ["For a fully amortizing fixed-rate mortgage with monthly payments, the principal-and-interest payment is calculated from the original loan balance, the monthly interest rate, and the number of monthly payments. The formula assumes the rate and scheduled payment remain constant for the full term.", "In the formula, the annual interest rate is expressed as a decimal and divided by 12. The loan term in years is multiplied by 12 to get the number of payments."],
        formula: "M = P × r × (1 + r)^n ÷ ((1 + r)^n − 1)",
        bullets: ["M = monthly principal-and-interest payment", "P = original loan principal", "r = monthly interest rate (annual rate ÷ 12)", "n = total number of monthly payments"],
      },
      {
        heading: "Worked example: a $320,000 mortgage",
        paragraphs: ["Assume a $400,000 purchase with a 20% down payment, leaving a $320,000 loan. At a 6.5% fixed annual rate over 30 years, the estimated monthly principal-and-interest payment is about $2,022.62. This is a mathematical illustration, not a current rate quote."],
        table: [{ label: "Home price", value: "$400,000" }, { label: "Down payment", value: "$80,000 (20%)" }, { label: "Loan amount", value: "$320,000" }, { label: "Interest rate / term", value: "6.5% fixed / 30 years" }, { label: "Monthly principal & interest", value: "$2,022.62" }],
      },
      {
        heading: "Your total monthly housing payment can be higher",
        paragraphs: ["Principal and interest are not always the full amount a homeowner pays each month. Depending on the loan and property, the monthly amount may also include property taxes, homeowners insurance, and mortgage insurance. HOA dues and some other ownership costs may be paid separately.", "For example, if the $400,000 home in the illustration has annual property taxes of $4,800 and annual homeowners insurance of $1,800, those costs add $400 and $150 per month. The estimated PITI is therefore $2,572.62 before any mortgage insurance, HOA dues, or other costs."],
        table: [{ label: "Principal & interest", value: "$2,022.62 / month" }, { label: "Property tax", value: "$400.00 / month" }, { label: "Homeowners insurance", value: "$150.00 / month" }, { label: "Illustrative PITI", value: "$2,572.62 / month" }],
      },
      {
        heading: "What changes the payment estimate?",
        paragraphs: ["A larger loan balance or higher interest rate generally increases principal and interest. A longer term generally lowers the scheduled monthly principal-and-interest payment but usually increases the total interest paid if the loan is kept for the full term. Property taxes and insurance depend on the home and location, and may change over time.", "A fixed-rate loan generally keeps its scheduled principal-and-interest payment stable, while escrow amounts can change when tax bills or insurance premiums change. Adjustable-rate mortgages can have changing principal-and-interest payments under the loan's rate-adjustment terms."],
      },
    ],
    faqs: [
      { question: "Does a mortgage payment include property taxes and insurance?", answer: "It may. Many servicers collect property taxes and homeowners insurance through an escrow account, but some borrowers pay those bills directly. Include them when estimating the full monthly cost of owning the home." },
      { question: "Is the mortgage payment formula the same for every loan?", answer: "The standard formula applies to fully amortizing fixed-rate loans with regular monthly payments. Adjustable-rate, interest-only, balloon, and other loan structures can work differently." },
      { question: "Why can my monthly mortgage payment change?", answer: "Even with a fixed-rate loan, the total amount due can change if escrowed property taxes or insurance premiums change. An adjustable interest rate or other loan terms can also affect the payment." },
    ],
    calculator: { href: "/mortgage-calculator-with-taxes-and-insurance/", label: "Mortgage Calculator with Taxes and Insurance" },
    sources: [
      { label: "CFPB: How do mortgage lenders calculate monthly payments?", url: "https://www.consumerfinance.gov/ask-cfpb/how-do-mortgage-lenders-calculate-monthly-payments-en-1965/" },
      { label: "CFPB: Principal and interest vs. total monthly payment", url: "https://www.consumerfinance.gov/ask-cfpb/on-a-mortgage-whats-the-difference-between-my-principal-and-interest-payment-and-my-total-monthly-payment-en-1941/" },
    ],
  },
  {
    slug: "how-extra-mortgage-payments-save-interest",
    title: "How Extra Mortgage Payments Save Interest | US Mortgage Calculator",
    description: "See how additional principal payments can shorten a mortgage and reduce interest, with a worked 30-year loan example and important lender-servicer checks.",
    h1: "How Much Can Extra Mortgage Payments Save?",
    lead: "An extra payment applied to mortgage principal can reduce the balance used to calculate future interest. The result can be a shorter payoff timeline and lower total interest, depending on when and how the servicer applies the payment.",
    sections: [
      {
        heading: "Why extra principal can reduce interest",
        paragraphs: ["Mortgage interest on a typical amortizing loan is calculated using the outstanding principal balance and the applicable interest rate. A principal-only payment lowers that balance earlier than the regular schedule would. Future interest is then calculated on a smaller balance.", "An extra amount should be clearly designated for principal reduction. Simply sending money early or paying part of a future installment may not have the same effect. Check your servicer's instructions and confirm how the payment was applied."],
      },
      {
        heading: "Worked example: adding $200 per month",
        paragraphs: ["Consider a $300,000, 30-year fixed-rate mortgage at 6.5%, with monthly payments and no fees or prepayment penalty included in this illustration. The scheduled principal-and-interest payment is about $1,896.20. Adding $200 to each monthly payment and applying it to principal produces the following modeled comparison."],
        table: [{ label: "Original loan", value: "$300,000" }, { label: "Rate and term", value: "6.5% fixed / 30 years" }, { label: "Scheduled principal & interest", value: "$1,896.20 / month" }, { label: "With extra principal", value: "$2,096.20 / month" }, { label: "Standard payoff", value: "360 months" }, { label: "Modeled payoff with extra", value: "277 months (about 23 years, 1 month)" }, { label: "Estimated interest without extra", value: "$382,633.47" }, { label: "Estimated interest with extra", value: "$279,184.67" }, { label: "Estimated interest reduction", value: "$103,448.79" }],
      },
      {
        heading: "Ways to make additional payments",
        paragraphs: ["Borrowers may add a fixed amount to each monthly payment, make occasional lump-sum principal payments, or increase payments when their budget allows. The timing matters: an earlier principal reduction generally has more time to reduce future interest than the same amount paid later.", "The illustration above assumes the extra $200 is paid every month from the beginning and applied directly to principal. Actual results can differ because of payment dates, rounding, servicing rules, loan terms, and any fees."],
        bullets: ["Confirm that extra funds are applied to principal, not held as an unapplied balance.", "Review your note and closing documents for any prepayment penalty terms.", "Keep an emergency fund and account for higher-interest debt before committing all spare cash to the mortgage.", "Compare the benefit of paying down the mortgage with other financial priorities."],
      },
      {
        heading: "How to compare your own scenario",
        paragraphs: ["Use the extra-payment calculator to enter your actual balance, rate, remaining term, and planned additional payment. Compare the estimated payoff date and total interest with the regular schedule. For an existing mortgage, use the current principal balance and remaining term rather than the original loan amount and term."],
      },
    ],
    faqs: [
      { question: "Does an extra mortgage payment automatically go to principal?", answer: "Not necessarily. Servicer procedures vary. Follow the servicer's instructions for principal-only payments and review your next statement to confirm how the funds were applied." },
      { question: "Is it better to pay extra every month or make a lump sum?", answer: "Earlier principal reduction generally reduces future interest for longer, but the best approach depends on when funds are available, loan terms, fees, and your cash reserves." },
      { question: "Can I be charged for paying my mortgage early?", answer: "Some loans have prepayment penalties, although they do not apply to every mortgage or every type of extra payment. Check your loan documents and ask your servicer before making a large additional payment." },
    ],
    calculator: { href: "/mortgage-calculator-extra-payments/", label: "Mortgage Calculator Extra Payments" },
    sources: [
      { label: "CFPB: How does paying down a mortgage work?", url: "https://www.consumerfinance.gov/ask-cfpb/how-does-paying-down-a-mortgage-work-en-1943/" },
      { label: "CFPB: What is a prepayment penalty?", url: "https://www.consumerfinance.gov/ask-cfpb/what-is-a-prepayment-penalty-en-1957/" },
    ],
  },
  {
    slug: "how-property-taxes-affect-mortgage-payments",
    title: "How Property Taxes Affect Mortgage Payments | US Mortgage Calculator",
    description: "Understand how annual property taxes affect monthly housing costs, escrow deposits, PITI, and the amount you should budget for a home.",
    h1: "How Do Property Taxes Affect Your Mortgage Payment?",
    lead: "Property taxes are not interest on your mortgage, but they are an important part of the cost of owning a home. When collected through escrow, they can increase the amount you send to your mortgage servicer each month.",
    sections: [
      {
        heading: "Convert an annual property tax bill into a monthly estimate",
        paragraphs: ["A simple budgeting estimate divides the expected annual property tax bill by 12. If a property has an estimated annual tax bill of $4,800, the monthly equivalent is $400. This is a planning estimate; the actual bill, assessment, exemptions, payment schedule, and local rules depend on the taxing jurisdiction."],
        formula: "Estimated monthly property tax = annual property tax ÷ 12",
        table: [{ label: "Illustrative annual property tax", value: "$4,800" }, { label: "Monthly budget equivalent", value: "$400" }],
      },
      {
        heading: "How property taxes enter PITI and escrow",
        paragraphs: ["PITI stands for principal, interest, taxes, and insurance. If your lender or servicer collects property taxes through escrow, part of your monthly payment is deposited into that account and later used to pay the tax bill. If taxes are not escrowed, you still owe them, but you generally pay the taxing authority directly.", "Using the $320,000 loan example from our mortgage payment guide, principal and interest are about $2,022.62 per month. Adding $400 in monthly property taxes and $150 in homeowners insurance produces an illustrative PITI of $2,572.62."],
      },
      {
        heading: "Why property taxes differ by location",
        paragraphs: ["Property tax bills are determined by local assessment practices, tax rates, exemptions, special assessments, and the taxable value of the property. Two homes with similar purchase prices can have different tax bills, even within the same state. A statewide average is only a starting point; use the local assessor or tax collector for a property-specific estimate."],
        bullets: ["Check the current tax bill and assessed value where available.", "Ask whether the current owner receives exemptions that may not transfer to a new owner.", "Check for local levies, special assessments, and reassessment rules after a sale.", "Budget for possible changes rather than assuming the current bill will remain fixed."],
      },
      {
        heading: "Escrow changes can change the amount due",
        paragraphs: ["Property taxes and homeowners insurance premiums can change over time. If they are paid through escrow, the servicer may adjust the monthly escrow amount after reviewing bills and the account balance. As a result, the total amount due can change even when the fixed-rate principal-and-interest portion does not."],
      },
    ],
    faqs: [
      { question: "Are property taxes part of my mortgage?", answer: "Property taxes are a cost of owning the home, not interest charged on the loan. They may be collected with your mortgage payment through escrow, or you may pay the tax authority directly." },
      { question: "How do I estimate monthly property taxes?", answer: "For a basic budget estimate, divide the expected annual tax bill by 12. For a home you are considering, verify the likely bill with the local assessor or tax collector because assessments and exemptions can change." },
      { question: "Can my mortgage payment increase if I have a fixed rate?", answer: "Yes. The scheduled principal-and-interest amount on a fixed-rate loan generally stays the same, but escrow amounts can change when property taxes or insurance premiums change." },
    ],
    calculator: { href: "/mortgage-calculator-with-taxes-and-insurance/", label: "Mortgage Calculator with Taxes and Insurance" },
    sources: [
      { label: "CFPB: What is an escrow or impound account?", url: "https://www.consumerfinance.gov/ask-cfpb/what-is-an-escrow-or-impound-account-en-140/" },
      { label: "CFPB: Difference between principal and interest and total payment", url: "https://www.consumerfinance.gov/ask-cfpb/on-a-mortgage-whats-the-difference-between-my-principal-and-interest-payment-and-my-total-monthly-payment-en-1941/" },
    ],
  },
  {
    slug: "piti-vs-pmi-explained",
    title: "PITI vs. PMI: What's the Difference? | US Mortgage Calculator",
    description: "Learn what PITI means, how private mortgage insurance differs, when PMI may apply, and how to estimate the full monthly housing payment.",
    h1: "PITI vs. PMI: What's the Difference?",
    lead: "PITI describes four basic parts of a housing payment: principal, interest, taxes, and insurance. PMI is a separate type of mortgage insurance that may be required on some conventional loans. The terms are related, but they do not mean the same thing.",
    sections: [
      {
        heading: "What PITI includes",
        paragraphs: ["PITI stands for Principal, Interest, Taxes, and Insurance. Principal repays the amount borrowed. Interest is the cost of borrowing. Taxes generally refer to property taxes, and insurance generally refers to homeowners insurance. Property taxes and homeowners insurance may be collected through escrow, depending on the loan and servicer."],
        bullets: ["Principal: reduces the outstanding loan balance.", "Interest: compensates the lender for lending money.", "Taxes: property taxes assessed by local taxing authorities.", "Insurance: homeowners insurance protecting against covered property losses."],
      },
      {
        heading: "What PMI is—and what it is not",
        paragraphs: ["Private mortgage insurance (PMI) is insurance that may be required on a conventional mortgage, often when the down payment is less than 20% of the home's purchase price. PMI protects the lender against losses if the borrower stops making payments; it does not protect the borrower from foreclosure or erase the debt.", "PMI is not the same as homeowners insurance. Homeowners insurance protects the property against covered risks, while PMI is designed to protect the lender. PMI is also not one of the four words in the PITI acronym, even though a PMI premium may be included in the amount a borrower pays each month."],
      },
      {
        heading: "Example: estimating PITI and PMI separately",
        paragraphs: ["Assume a home purchase with monthly principal and interest of $2,000, property taxes of $350 per month, and homeowners insurance of $150 per month. PITI is $2,500. If the loan also has a hypothetical PMI premium of $90 per month, the combined amount becomes $2,590 before HOA dues or other costs. The PMI figure is illustrative only; actual premiums depend on the loan and borrower profile."],
        table: [{ label: "Principal & interest", value: "$2,000 / month" }, { label: "Property taxes", value: "$350 / month" }, { label: "Homeowners insurance", value: "$150 / month" }, { label: "PITI", value: "$2,500 / month" }, { label: "Illustrative PMI", value: "$90 / month" }, { label: "PITI + PMI", value: "$2,590 / month" }],
      },
      {
        heading: "When can PMI be removed?",
        paragraphs: ["For many conventional mortgages covered by the federal Homeowners Protection Act, borrowers can generally request PMI cancellation when the principal balance is scheduled to reach 80% of the home's original value, subject to eligibility requirements. Automatic termination generally applies when the scheduled balance reaches 78% of original value if the borrower is current. FHA and VA mortgage insurance rules are different, so check the specific loan program and contact the servicer."],
      },
    ],
    faqs: [
      { question: "Is PMI included in PITI?", answer: "No. PMI is not one of the four elements in the PITI acronym. However, a PMI premium may be added to the borrower's total monthly amount due." },
      { question: "Does PMI protect the homeowner?", answer: "No. PMI protects the lender against certain losses if the borrower defaults. It does not protect the homeowner from foreclosure or replace homeowners insurance." },
      { question: "Does every borrower with less than 20% down pay PMI?", answer: "Not necessarily. PMI is commonly required for conventional loans with less than 20% down, but loan programs and lender requirements differ. FHA and VA loans use different mortgage insurance rules." },
    ],
    calculator: { href: "/mortgage-calculator-with-pmi/", label: "Mortgage Calculator with PMI" },
    sources: [
      { label: "CFPB: What is PITI?", url: "https://www.consumerfinance.gov/ask-cfpb/what-is-piti-en-152/" },
      { label: "CFPB: What is private mortgage insurance?", url: "https://www.consumerfinance.gov/ask-cfpb/what-is-private-mortgage-insurance-en-122/" },
      { label: "CFPB: When can I remove PMI?", url: "https://www.consumerfinance.gov/ask-cfpb/when-can-i-remove-private-mortgage-insurance-pmi-from-my-loan-en-202/" },
    ],
  },
];
