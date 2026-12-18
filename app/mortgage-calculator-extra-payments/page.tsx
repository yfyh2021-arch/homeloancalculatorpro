import CalculatorSeoPage, { calculatorMetadata, type CalculatorSeoConfig } from "@/app/components/CalculatorSeoPage";
const config: CalculatorSeoConfig = {
  slug: "mortgage-calculator-extra-payments",
  title: "Mortgage Calculator Extra Payments – See Interest Savings",
  description: "Use a mortgage calculator with extra payments to estimate an earlier payoff date, reduced total interest, and the effect of additional principal payments.",
  h1: "Mortgage Calculator Extra Payments",
  eyebrow: "Explore an earlier mortgage payoff",
  lead: "See how adding money to your regular mortgage payment may shorten your payoff timeline and reduce interest. Compare your standard schedule with monthly or one-time extra principal payments.",
  calculatorHeading: "Calculate mortgage savings from extra payments",
  calculatorDescription: "Set your regular loan terms, then enter an extra monthly principal amount or a one-time additional payment to compare payoff time and interest.",
  sections: [
    { heading: "How do extra mortgage payments work?", paragraphs: ["An extra principal payment reduces the outstanding loan balance beyond the principal already included in the scheduled payment. Because future interest is generally calculated using the remaining balance, paying principal earlier can reduce the interest charged over the life of a fixed-rate loan.", "The effect depends on your balance, interest rate, remaining term, payment timing, and how your servicer applies additional funds. This calculator models extra monthly principal and a one-time extra payment applied with the first modeled payment."] },
    { heading: "Monthly extra payments vs. a one-time payment", paragraphs: ["A recurring extra payment adds the same additional principal amount to each modeled monthly payment. A one-time payment makes a single additional principal reduction at the start of the schedule. You can change either input and compare the resulting payoff date and total interest.", "If your lender or servicer requires a special instruction to apply funds to principal, follow its process. The calculator assumes extra amounts reduce principal and does not model fees, prepayment restrictions, payment posting delays, or servicer-specific allocation rules."] },
    { heading: "What the mortgage extra payment calculator shows", paragraphs: ["The comparison includes estimated total interest with the scheduled payment, estimated interest with extra payments, interest saved, and the modeled payoff month. The amortization table shows the principal, interest, and extra principal credited in each period.", "Taxes, homeowners insurance, PMI, and HOA dues are displayed in the housing-cost estimate but are not included in the loan-interest savings calculation. This distinction keeps the payoff comparison focused on the loan balance and debt service."] },
  ],
  faqs: [
    { question: "Do extra mortgage payments reduce interest?", answer: "When additional funds are applied to principal, they reduce the outstanding balance used to calculate future interest. The amount saved depends on the loan terms, timing, and servicer processing." },
    { question: "Can I enter a one-time extra mortgage payment?", answer: "Yes. Enter a one-time extra payment in the calculator. The current model applies it with the first scheduled payment and shows the resulting payoff and interest estimate." },
    { question: "Does this calculator show how much earlier I can pay off my mortgage?", answer: "Yes. It compares the standard schedule with the schedule that includes your extra principal inputs and displays the estimated payoff month and number of payments." },
    { question: "Are taxes and insurance included in interest savings?", answer: "No. Property taxes, homeowners insurance, PMI, and HOA dues are part of the broader monthly housing estimate, but they do not reduce the loan principal and are excluded from the loan-interest calculation." },
  ],
};
export const metadata = calculatorMetadata(config);
export default function Page() { return <CalculatorSeoPage config={config} />; }
