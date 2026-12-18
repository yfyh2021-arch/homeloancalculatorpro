export function calculateMortgage(principal:number, annualRate:number, years:number) {
  const n = Math.max(1, Math.round(years * 12));
  const r = annualRate / 100 / 12;
  const payment = r === 0 ? principal / n : principal * r / (1 - Math.pow(1 + r, -n));
  const totalPaid = payment * n;
  return { payment, totalInterest: totalPaid - principal, totalPaid, months: n };
}
