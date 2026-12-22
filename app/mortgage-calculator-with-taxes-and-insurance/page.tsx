import CalculatorSeoPage, { calculatorMetadata, type CalculatorSeoConfig } from "@/app/components/CalculatorSeoPage";

const config: CalculatorSeoConfig = {
  slug: "mortgage-calculator-with-taxes-and-insurance",
  title: "Mortgage Calculator with Taxes and Insurance | Estimate PITI",
  description: "Estimate your monthly mortgage payment with property taxes, homeowners insurance, PMI, and HOA. Calculate principal, interest, taxes, insurance, and total housing costs.",
  h1: "Mortgage Calculator with Taxes and Insurance",
  eyebrow: "Estimate your complete monthly housing cost",
  lead: "A mortgage payment is often more than principal and interest. Add property taxes, homeowners insurance, optional PMI, and HOA dues to estimate your monthly PITI payment and broader housing cost before you buy.",
  calculatorHeading: "Calculate your mortgage payment with taxes and insurance",
  calculatorDescription: "Enter your loan details and estimated annual housing costs. Annual property taxes and homeowners insurance are converted to monthly amounts and itemized alongside principal and interest.",
  sections: [
    {
      heading: "What is included in a mortgage payment with taxes and insurance?",
      paragraphs: [
        "Principal and interest repay the mortgage itself: principal reduces the amount you owe, while interest is the cost of borrowing. Property taxes and homeowners insurance are two additional costs that many homeowners pay monthly through an escrow account or budget for separately. Together, principal, interest, taxes, and insurance are commonly called PITI.",
        "This calculator also has separate inputs for private mortgage insurance (PMI) and homeowners association (HOA) dues. PMI may apply when a conventional borrower makes a smaller down payment, subject to the loan's rules. HOA dues are charged by an association rather than being part of the mortgage loan. Keeping these items separate makes it easier to see both the PITI estimate and the wider monthly housing budget."
      ],
      bullets: [
        "Principal and interest: the scheduled monthly loan payment.",
        "Property taxes: the annual property-tax estimate divided by 12.",
        "Homeowners insurance: the annual premium estimate divided by 12.",
        "PMI and HOA: optional additional monthly costs entered separately."
      ]
    },
    {
      heading: "How to estimate property taxes and homeowners insurance",
      paragraphs: [
        "For the most useful estimate, start with the property's current tax bill or ask the local assessor or treasurer how taxes are calculated. A tax amount from the previous owner may change after a sale, reassessment, exemption change, or local rate adjustment. Do not assume a neighboring home's bill will match the property you are considering.",
        "If you do not have a parcel-specific bill yet, the calculator's state and county lookup can provide a statistical benchmark based on published Census data. It is a planning reference, not an official tax rate, a prediction of your future bill, or a parcel-level assessment. Confirm the amount with the local taxing authority before relying on it for a purchase decision.",
        "For homeowners insurance, use a current quote for the actual property and the coverage you intend to buy. Premiums can vary with location, replacement cost, construction type, roof age, deductible, coverage limits, claims history, and local catastrophe exposure. A broad national average can be a poor substitute for a property-specific quote."
      ],
      bullets: [
        "Property tax: use the latest bill when available and ask whether a sale triggers reassessment.",
        "Insurance: compare quotes using similar coverage limits and deductibles.",
        "Escrow: ask the lender whether taxes and insurance will be collected with the monthly payment and whether an initial escrow deposit is due at closing."
      ]
    },
    {
      heading: "Example: estimate a mortgage payment with taxes and insurance",
      paragraphs: [
        "Consider a hypothetical $350,000 home purchase with a 20% down payment ($70,000), leaving a $280,000 fixed-rate mortgage. At a 6.5% annual interest rate over 30 years, the estimated principal-and-interest payment is about $1,769.79 per month. If annual property taxes are $4,200 ($350 per month) and homeowners insurance is $1,800 per year ($150 per month), estimated PITI is about $2,269.79 per month.",
        "The $2,269.79 estimate does not include HOA dues, utilities, maintenance, repairs, or other assessments. If the property has a monthly HOA fee or the loan requires PMI, add those amounts to understand the broader monthly housing cost. This example is illustrative, not a mortgage rate, tax assessment, or insurance quote."
      ]
    },
    {
      heading: "Why your total monthly housing cost can be higher than principal and interest",
      paragraphs: [
        "A lender's advertised payment may show principal and interest only. Your actual monthly cash requirement can be higher after property taxes, homeowners insurance, mortgage insurance, and association dues are considered. Some lenders collect taxes and insurance in escrow; others may allow eligible borrowers to pay certain bills directly. Escrow collection changes how bills are paid, not whether those costs exist.",
        "Escrow payments can also change over time. If property taxes or insurance premiums rise, the servicer may adjust the monthly escrow amount and may collect an escrow shortage under the terms of the loan. Ask the lender how it estimates the initial escrow payment and how often the account is reviewed.",
        "Use the itemized result as a planning estimate rather than a complete cost-of-ownership figure. Set aside room in your budget for utilities, routine maintenance, unexpected repairs, closing costs, and possible changes in taxes or insurance."
      ]
    },
    {
      heading: "How to use this mortgage calculator",
      paragraphs: [
        "Enter the home price, down payment, interest rate, and loan term to calculate principal and interest. Then enter annual property taxes and annual homeowners insurance. The calculator converts those annual figures into monthly amounts and displays them separately. Add PMI or HOA dues if they apply to the property you are evaluating.",
        "Try a second scenario with a different down payment, rate, tax bill, or insurance quote. Comparing scenarios can show which assumptions have the largest effect on the monthly estimate. For a county-level starting point, use the site's property-tax lookup, then replace the benchmark with the actual property information when it becomes available."
      ]
    }
  ],
  faqs: [
    { question: "Does this mortgage calculator include property taxes and homeowners insurance?", answer: "Yes. Enter annual property taxes and annual homeowners insurance. Each annual amount is divided by 12 and added to principal and interest in the monthly housing estimate. You can also enter optional PMI and HOA costs." },
    { question: "What does PITI stand for?", answer: "PITI stands for principal, interest, taxes, and insurance. It describes four major components of a housing payment. PMI and HOA dues are additional costs and are shown separately by this calculator." },
    { question: "Are property taxes included in every mortgage payment?", answer: "Not necessarily. Many lenders collect property taxes through an escrow account, while some borrowers pay the taxing authority directly when their loan permits it. Either way, property taxes remain a housing expense and should be included in your budget." },
    { question: "Are the county property-tax estimates exact?", answer: "No. County figures are statistical planning benchmarks based on published Census median tax and home-value data. They are not official tax rates or a bill for a specific parcel. Confirm the current and expected tax amount with the local assessor or treasurer." },
    { question: "Can property taxes change after I buy a home?", answer: "Yes. A reassessment, change in assessed value, local tax rate, exemption, or special assessment can affect the bill. Ask the local assessor how a transfer may affect the property's assessment and verify the current rules for the address." },
    { question: "Should I use an insurance estimate or a quote?", answer: "Use a current quote for the specific property whenever possible. Premiums depend on the home's location, characteristics, coverage, deductible, and insurer, so a general estimate may differ substantially from the actual premium." },
    { question: "Does PITI include HOA dues, utilities, and maintenance?", answer: "No. HOA dues are separate from PITI, and utilities and maintenance are not included in this calculator's PITI total. Add applicable HOA dues separately and budget for utilities, repairs, and routine upkeep." }
  ],
};

export const metadata = calculatorMetadata(config);
export default function Page() { return <CalculatorSeoPage config={config} />; }
