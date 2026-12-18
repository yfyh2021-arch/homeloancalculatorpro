import CalculatorSeoPage, { calculatorMetadata, type CalculatorSeoConfig } from "@/app/components/CalculatorSeoPage";
const config: CalculatorSeoConfig = {
  slug: "mortgage-amortization-calculator",
  title: "Mortgage Amortization Calculator – Monthly Payment Schedule",
  description: "Create a mortgage amortization schedule showing principal, interest, extra payments, and remaining balance by month or year. Export your schedule as CSV.",
  h1: "Mortgage Amortization Calculator",
  eyebrow: "Understand every payment over time",
  lead: "Build a month-by-month mortgage amortization schedule. See how each payment is divided between principal and interest, track your remaining balance, and review annual totals.",
  calculatorHeading: "Build your mortgage amortization schedule",
  calculatorDescription: "Enter your loan amount, rate, term, and payment start month. Add extra principal payments to see how the amortization schedule changes.",
  sections: [
    { heading: "What is a mortgage amortization schedule?", paragraphs: ["A mortgage amortization schedule is a payment-by-payment view of how a loan balance is repaid over time. For a typical fixed-rate, fully amortizing mortgage with monthly payments, each scheduled payment includes interest on the outstanding balance and a principal amount that reduces that balance.", "Early in the loan, the interest portion is usually larger because the outstanding balance is higher. As principal is repaid, the balance falls and the interest portion of later payments generally becomes smaller."] },
    { heading: "How to read the amortization table", paragraphs: ["The monthly schedule displays the payment number, payment month, beginning balance, scheduled principal, interest, extra principal, and ending balance. Switch to the annual summary to review principal, interest, extra principal, total payments, and the ending balance for each year.", "Use the CSV export to continue working with the schedule in a spreadsheet, or use the print option to create a paper copy. The figures are estimates based on the assumptions entered in the calculator."] },
    { heading: "How extra payments change amortization", paragraphs: ["Additional principal reduces the balance faster than the scheduled payment alone. The schedule recalculates the remaining balance and interest after each modeled extra payment, which can shorten the payoff period and reduce total interest.", "The current model applies a one-time extra payment with the first payment and recurring extra principal monthly. Actual servicers may have different payment posting and principal-allocation procedures, so compare the estimate with your loan documents and servicer instructions."] },
  ],
  faqs: [
    { question: "What information do I need for a mortgage amortization schedule?", answer: "You need the loan amount, annual interest rate, repayment term, and the month the first payment is modeled. You can optionally add monthly or one-time extra principal payments." },
    { question: "Why does the interest portion change over time?", answer: "For a standard fixed-rate amortizing loan, interest is calculated on the remaining principal balance. As the balance declines, the interest portion generally declines and more of the scheduled payment goes toward principal." },
    { question: "Can I download my mortgage amortization schedule?", answer: "Yes. Use the Download CSV control to export the monthly payment schedule. You can also switch to annual summary or use the print control." },
    { question: "Does the schedule include property taxes and insurance?", answer: "The schedule focuses on loan principal and interest. Property taxes, homeowners insurance, PMI, and HOA dues are displayed separately in the monthly housing-cost estimate and are not amortized as part of the loan balance." },
  ],
};
export const metadata = calculatorMetadata(config);
export default function Page() { return <CalculatorSeoPage config={config} />; }
