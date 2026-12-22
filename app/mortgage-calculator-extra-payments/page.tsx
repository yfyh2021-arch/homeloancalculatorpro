import CalculatorSeoPage, { calculatorMetadata, type CalculatorSeoConfig } from "@/app/components/CalculatorSeoPage";

const config: CalculatorSeoConfig = {
  slug: "mortgage-calculator-extra-payments",
  title: "Mortgage Calculator Extra Payments | Compare Payoff & Interest",
  description: "Use this mortgage calculator with extra payments to estimate an earlier payoff date, lower total interest, and the impact of additional monthly or one-time principal payments.",
  h1: "Mortgage Calculator Extra Payments",
  eyebrow: "Compare extra principal payment strategies",
  lead: "See how paying extra toward mortgage principal may shorten your loan and reduce interest. Compare your regular payment with a recurring monthly extra amount or a one-time additional payment.",
  calculatorHeading: "Calculate mortgage savings from extra payments",
  calculatorDescription: "Enter your loan terms, then add an extra monthly principal amount or a one-time payment. Compare the estimated payoff timeline and loan interest with your scheduled-payment scenario.",
  sections: [
    {
      heading: "How do extra mortgage payments work?",
      paragraphs: [
        "A scheduled mortgage payment includes interest and principal. An additional principal payment reduces the outstanding loan balance beyond the principal already included in the scheduled payment. Because interest on a typical fixed-rate amortizing mortgage is calculated using the remaining balance, reducing that balance earlier can lower future interest and shorten the repayment period.",
        "The benefit depends on the current balance, interest rate, remaining term, timing of the extra payment, and how the mortgage servicer applies the funds. This calculator models an extra monthly principal amount and a one-time extra payment applied with the first modeled payment. It assumes the extra amounts reduce principal."
      ],
      bullets: [
        "Extra monthly principal: a recurring additional amount with each modeled monthly payment.",
        "One-time extra payment: a single additional principal reduction applied with the first modeled payment.",
        "Scheduled payment: the regular principal-and-interest amount based on the entered loan terms."
      ]
    },
    {
      heading: "Monthly extra payments vs. a one-time lump-sum payment",
      paragraphs: [
        "A recurring monthly amount steadily reduces the balance throughout the repayment schedule. A lump-sum payment makes a larger reduction at one point in time. When the same total dollars are paid earlier, they generally have more time to reduce the balance on which future interest is calculated. The exact comparison depends on when the funds are available and when the servicer credits them to principal.",
        "Use the calculator to test amounts you could realistically maintain. For example, compare a smaller recurring amount with a one-time payment, or test several monthly amounts to see how the modeled payoff period changes. Do not assume a result for one payment schedule will apply to a different loan or payment date."
      ]
    },
    {
      heading: "Example: the effect of an extra $200 per month",
      paragraphs: [
        "For illustration, consider a $300,000 fixed-rate mortgage at 6.5% over 30 years. The scheduled principal-and-interest payment is approximately $1,896.20 per month. In a simplified monthly amortization model, adding $200 of principal with each scheduled payment from the first month reduces the modeled payoff period from 360 payments to about 277 payments, or approximately 23 years and 1 month.",
        "Under those assumptions, estimated loan interest falls from about $382,633 to about $279,185, a modeled difference of approximately $103,449. The final payment is smaller than a full scheduled payment, so the calculation uses the actual remaining balance rather than charging a full extra installment. This is a mathematical illustration, not a promise of savings or a quote for any particular loan."
      ]
    },
    {
      heading: "Make sure additional payments are applied to principal",
      paragraphs: [
        "Sending more money than the amount due does not always mean the excess will be applied in the way you intend. Depending on the servicer's process, an additional amount may be treated as a future payment, held in a suspense account, or applied according to the loan's payment-allocation rules. Check your statement and the servicer's instructions for making principal-only payments.",
        "This calculator assumes extra payments reduce principal when modeled. It does not model servicer-specific allocation rules, payment posting delays, fees, prepayment restrictions, recasting, or changes to the required monthly payment. Confirm how your lender handles additional funds before changing your payment routine."
      ],
      bullets: [
        "Select the servicer's principal-only or additional-principal instruction when required.",
        "Check the next statement to confirm the principal balance changed as expected.",
        "Keep making the required scheduled payment unless your servicer confirms a different amount is due."
      ]
    },
    {
      heading: "When extra mortgage payments may not be the best use of cash",
      paragraphs: [
        "Paying down a mortgage can reduce debt and interest, but extra payments also make cash less accessible. Before committing to a larger payment, consider whether you have an emergency reserve, high-interest debt, upcoming home repairs, and other near-term expenses. Compare the mortgage rate and loan terms with the alternatives available to you rather than assuming that every extra dollar should go to the mortgage.",
        "Also review whether your loan has a prepayment penalty or other restrictions. The calculator does not evaluate your full financial situation or determine whether prepayment is the right choice; it only estimates the amortization effect under the inputs you provide."
      ]
    },
    {
      heading: "What this mortgage extra payment calculator shows",
      paragraphs: [
        "The comparison estimates the interest and payoff timeline for the scheduled-payment scenario and the scenario with your extra principal inputs. The amortization schedule shows how principal, interest, and additional principal affect the remaining balance in each modeled period.",
        "Property taxes, homeowners insurance, PMI, and HOA dues may appear in the broader monthly housing-cost estimate, but they do not pay down the mortgage balance and are excluded from the loan-interest savings calculation. For a full monthly housing estimate, use the mortgage calculator with taxes and insurance. For a period-by-period breakdown of principal and interest, see the mortgage amortization calculator."
      ]
    }
  ],
  faqs: [
    { question: "Do extra mortgage payments reduce interest?", answer: "They can reduce future interest when the additional funds are applied to principal. A lower outstanding balance generally means less interest accrues over time, but the amount saved depends on the loan terms, payment timing, and servicer processing." },
    { question: "Does this calculator support a one-time extra mortgage payment?", answer: "Yes. Enter a one-time extra payment. The current model applies it with the first scheduled payment and estimates the resulting payoff timeline and loan interest." },
    { question: "How much faster can I pay off my mortgage with an extra payment?", answer: "It depends on the balance, rate, remaining term, amount, and timing. Enter your loan details and extra principal amount to compare the modeled number of payments with the regular schedule." },
    { question: "Should I make extra payments every month or pay a lump sum?", answer: "The better fit depends on your cash flow and when funds are available. This calculator lets you compare a recurring monthly amount with a one-time payment, but it does not account for your full financial circumstances or liquidity needs." },
    { question: "Do I need to tell my mortgage servicer to apply extra money to principal?", answer: "Often you should follow the servicer's instructions for additional-principal payments. Do not assume excess funds will automatically be applied as intended. Check the payment options and verify the transaction on your statement." },
    { question: "Will an extra payment lower my required monthly mortgage payment?", answer: "Usually, an extra principal payment shortens the payoff timeline rather than automatically lowering the required scheduled payment. A mortgage recast, if offered and approved by the servicer, is a separate process that may recalculate the payment." },
    { question: "Are property taxes and insurance included in mortgage interest savings?", answer: "No. Property taxes, homeowners insurance, PMI, and HOA dues are housing costs, not principal repayments. They are excluded from the loan-interest savings calculation." },
    { question: "Does this calculator include prepayment penalties or payment delays?", answer: "No. The model assumes extra payments are credited to principal as entered. It does not calculate prepayment penalties, fees, payment-posting delays, or servicer-specific allocation rules. Review your loan documents and ask your servicer about applicable terms." }
  ],
};

export const metadata = calculatorMetadata(config);
export default function Page() { return <CalculatorSeoPage config={config} />; }
