import CalculatorSeoPage, { calculatorMetadata, type CalculatorSeoConfig } from "@/app/components/CalculatorSeoPage";
const config: CalculatorSeoConfig = {
  slug: "mortgage-calculator-with-taxes-and-insurance",
  title: "Mortgage Calculator with Taxes and Insurance",
  description: "Estimate your monthly mortgage payment with property taxes, homeowners insurance, PMI, and HOA. Explore a fuller PITI housing cost estimate.",
  h1: "Mortgage Calculator with Taxes and Insurance",
  eyebrow: "Complete monthly housing cost estimate",
  lead: "Estimate more than principal and interest. Add annual property taxes, homeowners insurance, private mortgage insurance, and HOA dues to understand your estimated monthly housing cost.",
  calculatorHeading: "Calculate your mortgage payment with taxes and insurance",
  calculatorDescription: "Enter your loan details and annual housing costs. The calculator converts annual property tax and insurance estimates into monthly amounts and adds optional PMI and HOA dues.",
  sections: [
    { heading: "What is included in a mortgage payment with taxes and insurance?", paragraphs: ["A principal-and-interest payment covers repayment of the loan balance and the interest charged by the lender. Many homeowners also budget for property taxes and homeowners insurance. These four components are commonly described as PITI: principal, interest, taxes, and insurance.", "This calculator also lets you include optional monthly PMI and homeowners association (HOA) dues. Those costs are shown separately so you can see how they affect the broader monthly housing budget."] },
    { heading: "How to estimate property taxes and homeowners insurance", paragraphs: ["Enter the property's annual tax bill when you have it. You can also select a state and county in the calculator to view a statistical property-tax benchmark based on Census data. County estimates use ratios of published median values; they are planning references, not official tax rates or a parcel-specific tax bill.", "For homeowners insurance, use a quote for the specific property and coverage. Premiums can vary with location, construction, age, replacement cost, deductible, and local risk factors. Replace the default estimate with a current quote whenever possible."] },
    { heading: "Example: estimating a mortgage payment with taxes and insurance", paragraphs: ["Consider a hypothetical $350,000 home purchase with a 20% down payment ($70,000), a $280,000 fixed-rate loan, a 6.5% annual interest rate, and a 30-year term. The estimated principal-and-interest payment is about $1,769.79 per month. If annual property taxes are $4,200 ($350 per month) and homeowners insurance is $1,800 per year ($150 per month), the estimated monthly PITI total is about $2,269.79 before any HOA dues or other costs.", "This example is illustrative, not a rate or insurance quote. Your result will change with the actual loan amount, rate, term, property-tax bill, insurance premium, PMI, and HOA charges. Enter the details for the property you are evaluating to produce your own estimate."] },
    { heading: "Why the full monthly payment can be higher than principal and interest", paragraphs: ["A mortgage payment advertised as principal and interest does not necessarily represent the full cost of owning the home. Property taxes and insurance may be collected through an escrow account, billed separately, or handled differently depending on the loan and servicer.", "Use the itemized breakdown to compare the loan payment with the wider monthly housing estimate. The estimate does not include utilities, maintenance, repairs, closing costs, or every possible assessment."] },
  ],
  faqs: [
    { question: "Does this mortgage calculator include property taxes and insurance?", answer: "Yes. Enter annual property taxes and annual homeowners insurance. The calculator divides each annual amount by 12 and adds the monthly amounts to principal and interest. You can also include PMI and HOA dues." },
    { question: "What does PITI stand for?", answer: "PITI stands for principal, interest, taxes, and insurance. It is a common way to describe four major components of a monthly housing payment. PMI and HOA dues are separate additional costs." },
    { question: "Are the county property tax figures exact?", answer: "No. County figures are statistical planning estimates derived from published Census median taxes and median home values. They are not official tax rates or a tax bill for a particular property. Check the current bill with the local assessor or treasurer." },
    { question: "Should I use an insurance estimate or a quote?", answer: "Use a current quote for the specific property when available. Insurance costs depend on the home's location, characteristics, coverage, deductible, and insurer." },
  ],
};
export const metadata = calculatorMetadata(config);
export default function Page() { return <CalculatorSeoPage config={config} />; }
