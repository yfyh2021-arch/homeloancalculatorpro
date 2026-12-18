import CalculatorSeoPage, { calculatorMetadata, type CalculatorSeoConfig } from "@/app/components/CalculatorSeoPage";
const config: CalculatorSeoConfig = {
  slug: "mortgage-calculator-with-pmi",
  title: "Mortgage Calculator with PMI – Estimate Monthly Payment",
  description: "Estimate your mortgage payment with private mortgage insurance. Add PMI to principal, interest, property taxes, homeowners insurance, and HOA costs.",
  h1: "Mortgage Calculator with PMI",
  eyebrow: "Include private mortgage insurance in your estimate",
  lead: "Estimate your monthly mortgage payment with PMI included. Compare principal and interest with property taxes, homeowners insurance, mortgage insurance, and optional HOA dues.",
  calculatorHeading: "Calculate your mortgage payment with PMI",
  calculatorDescription: "Enter an estimated monthly PMI amount from your lender or loan estimate. The calculator adds it to your broader monthly housing-cost breakdown.",
  sections: [
    { heading: "What is private mortgage insurance (PMI)?", paragraphs: ["Private mortgage insurance, commonly called PMI, is often required on conventional mortgages when the down payment is below a lender's required threshold. It generally protects the lender rather than serving as homeowners insurance for the borrower.", "PMI costs and rules vary by loan type, lender, down payment, loan-to-value ratio, credit profile, and other underwriting factors. Use a lender-provided estimate or a current Loan Estimate when possible."] },
    { heading: "How to calculate a mortgage payment with PMI", paragraphs: ["Enter the home price, down payment, interest rate, and loan term. Then enter the estimated monthly PMI amount in the PMI field. The calculator adds that amount to principal and interest, monthly property tax, monthly homeowners insurance, and any HOA dues entered.", "The PMI field is a manual estimate. This version does not calculate an insurance premium from lender pricing or automatically determine when PMI can be cancelled. Ask your servicer about the requirements and timing that apply to your specific loan."] },
    { heading: "PMI is different from homeowners insurance", paragraphs: ["Homeowners insurance is intended to protect the property against covered losses under the policy. PMI is mortgage insurance associated with certain loan arrangements and is generally designed to protect the lender against borrower default risk.", "Keep these amounts separate when building a housing budget. If your loan is FHA, VA, USDA, or another non-conventional product, mortgage insurance or guarantee-fee terminology and cancellation rules may differ from conventional PMI."] },
  ],
  faqs: [
    { question: "Does this calculator include PMI in the monthly payment?", answer: "Yes. Enter the estimated monthly PMI amount. It is added to principal and interest, property taxes, homeowners insurance, and HOA dues in the broader monthly housing-cost estimate." },
    { question: "Does PMI automatically apply when my down payment is below 20%?", answer: "A down payment below 20% often leads to PMI on conventional mortgages, but requirements depend on the loan program and lender. Some loan types use different mortgage insurance or guarantee-fee structures." },
    { question: "Can this calculator tell me when PMI will be removed?", answer: "No. The PMI amount is entered manually, and this calculator does not model automatic PMI cancellation. Contact your servicer and review your loan documents for the applicable cancellation requirements." },
    { question: "Is PMI the same as homeowners insurance?", answer: "No. Homeowners insurance provides property coverage under an insurance policy. PMI is mortgage insurance generally intended to protect the lender, not the homeowner's belongings or property against covered damage." },
  ],
};
export const metadata = calculatorMetadata(config);
export default function Page() { return <CalculatorSeoPage config={config} />; }
