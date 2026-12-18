"use client";

import { useEffect, useMemo, useState } from "react";
import { states } from "@/lib/states";
import { calculateMortgage } from "@/lib/mortgage";

type PaymentRow = {
  month:number; date:string; beginning:number; scheduledPayment:number;
  principal:number; interest:number; extra:number; totalPrincipal:number;
  ending:number; totalPayment:number;
};
type ScheduleResult = { rows:PaymentRow[]; totalInterest:number; totalPaid:number; payoffMonths:number };
const money=(v:number)=>new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:2}).format(v);
const compactMoney=(v:number)=>new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:0}).format(v);
const clamp=(v:number,min:number,max:number)=>Math.min(max,Math.max(min,Number.isFinite(v)?v:min));
const dateLabel=(value:string)=>{const [y,m]=value.split("-").map(Number);return new Date(y,m-1,1).toLocaleDateString("en-US",{month:"short",year:"numeric"});};

function buildSchedule(principal:number,rate:number,years:number,start:string,extraMonthly:number,oneTime:number):ScheduleResult{
  if(principal<=0)return {rows:[],totalInterest:0,totalPaid:0,payoffMonths:0};
  const monthlyRate=rate/100/12, months=years*12;
  const regular=monthlyRate===0?principal/months:principal*monthlyRate/(1-Math.pow(1+monthlyRate,-months));
  const [startYear,startMonth]=start.split("-").map(Number);
  let balance=principal,totalInterest=0,totalPaid=0;
  const rows:PaymentRow[]=[];
  for(let i=1;i<=months&&balance>0.005;i++){
    const beginning=balance;
    const interest=monthlyRate===0?0:balance*monthlyRate;
    const scheduledPrincipal=Math.min(balance,Math.max(0,regular-interest));
    const extra=Math.min(Math.max(0,balance-scheduledPrincipal),Math.max(0,extraMonthly)+(i===1?Math.max(0,oneTime):0));
    const principalPaid=Math.min(balance,scheduledPrincipal+extra);
    const actualInterest=interest;
    const payment=principalPaid+actualInterest;
    balance=Math.max(0,balance-principalPaid);
    const date=new Date(startYear,startMonth-1+i-1,1);
    rows.push({month:i,date:date.toISOString().slice(0,7),beginning,scheduledPayment:Math.min(regular,beginning+interest),principal:scheduledPrincipal,interest:actualInterest,extra,totalPrincipal:principalPaid,ending:balance,totalPayment:payment});
    totalInterest+=actualInterest;totalPaid+=payment;
  }
  return {rows,totalInterest,totalPaid,payoffMonths:rows.length};
}

type CountyTax = { countyName:string; medianTax:number|null; medianHomeValue:number|null; rate:number|null; countyFips:string; stateAbbr:string; stateName:string };
type CountyDataset = { counties:CountyTax[] };
export default function MortgageCalculator({stateName,effectiveTaxRate,initialStateAbbr,heading,description}:{stateName:string;effectiveTaxRate?:number;initialStateAbbr?:string;heading?:string;description?:string}){
  const [selectedState,setSelectedState]=useState(initialStateAbbr||"");
  const [selectedCounty,setSelectedCounty]=useState<CountyTax|null>(null);
  const [countyData,setCountyData]=useState<CountyTax[]>([]);
  const [countyLoading,setCountyLoading]=useState(false),[countyError,setCountyError]=useState("");
  useEffect(()=>{let active=true;setCountyLoading(true);fetch("/data/county-property-tax.json").then(r=>{if(!r.ok)throw new Error("County dataset has not been generated. Run npm run data:refresh and rebuild.");return r.json();}).then((data:CountyDataset)=>{if(active)setCountyData(data.counties||[]);}).catch(()=>{if(active)setCountyError("County tax data is not available yet. Run npm run data:refresh, then rebuild the site.");}).finally(()=>{if(active)setCountyLoading(false);});return()=>{active=false;};},[]);
  const countyOptions=useMemo(()=>countyData.filter(c=>c.stateAbbr===selectedState),[countyData,selectedState]);
  useEffect(()=>{setSelectedCounty(null);},[selectedState]);
  const [price,setPrice]=useState(500000),[down,setDown]=useState(100000),[downPct,setDownPct]=useState(20);
  const [rate,setRate]=useState(6.5),[years,setYears]=useState(30),[start,setStart]=useState("2027-01");
  const [tax,setTax]=useState(6000),[taxEdited,setTaxEdited]=useState(false),[insurance,setInsurance]=useState(1800),[pmi,setPmi]=useState(0),[hoa,setHoa]=useState(100);
  const [extraMonthly,setExtraMonthly]=useState(0),[oneTime,setOneTime]=useState(0);
  const [view,setView]=useState<"monthly"|"annual">("monthly"),[page,setPage]=useState(0),[yearFilter,setYearFilter]=useState("all");
  const loan=Math.max(0,price-down);
  const selectedStateBenchmark=states.find(s=>s.abbr===selectedState)?.effectivePropertyTaxRate2024;
  const activeTaxRate=selectedCounty?(selectedCounty.rate??undefined):(selectedStateBenchmark??(selectedState?undefined:effectiveTaxRate));
  const benchmarkTax=activeTaxRate===undefined?(selectedCounty?.medianTax??6000):Math.round(price*activeTaxRate/100);
  const annualTax=taxEdited?tax:benchmarkTax;
  const standard=useMemo(()=>buildSchedule(loan,rate,years,start,0,0),[loan,rate,years,start]);
  const accelerated=useMemo(()=>buildSchedule(loan,rate,years,start,extraMonthly,oneTime),[loan,rate,years,start,extraMonthly,oneTime]);
  const regularPayment=useMemo(()=>calculateMortgage(loan,rate,years).payment,[loan,rate,years]);
  const monthlyTax=annualTax/12,monthlyInsurance=insurance/12;
  const housing=regularPayment+monthlyTax+monthlyInsurance+pmi+hoa;
  const savedInterest=Math.max(0,standard.totalInterest-accelerated.totalInterest);
  const payoffDate=accelerated.rows.length?dateLabel(accelerated.rows[accelerated.rows.length-1].date):"—";
  const yearsAvailable=Array.from(new Set(accelerated.rows.map(r=>r.date.slice(0,4))));
  const annual=useMemo(()=>{const map=new Map<string,{year:string,principal:number,interest:number,extra:number,ending:number,payments:number}>();for(const r of accelerated.rows){const y=r.date.slice(0,4);const item=map.get(y)||{year:y,principal:0,interest:0,extra:0,ending:0,payments:0};item.principal+=r.principal;item.interest+=r.interest;item.extra+=r.extra;item.ending=r.ending;item.payments+=r.totalPayment;map.set(y,item);}return Array.from(map.values());},[accelerated]);
  const visibleRows=useMemo(()=>accelerated.rows.filter(r=>yearFilter==="all"||r.date.startsWith(yearFilter)),[accelerated.rows,yearFilter]);
  const pageSize=12,pageCount=Math.max(1,Math.ceil(visibleRows.length/pageSize));
  const pageRows=visibleRows.slice(page*pageSize,(page+1)*pageSize);
  const visibleAnnual=annual.filter(r=>yearFilter==="all"||r.year===yearFilter);
  const downChanged=(v:number)=>{const d=clamp(v,0,price);setDown(d);setDownPct(price>0?d/price*100:0);};
  const priceChanged=(v:number)=>{const p=clamp(v,0,100000000);setPrice(p);setDown(Math.min(p,p*downPct/100));};
  const pctChanged=(v:number)=>{const p=clamp(v,0,100);setDownPct(p);setDown(price*p/100);};
  const exportCsv=()=>{const head=["Payment #","Date","Beginning Balance","Scheduled Payment","Principal","Interest","Extra Principal","Total Principal","Ending Balance","Total Payment"];const lines=accelerated.rows.map(r=>[r.month,r.date,r.beginning.toFixed(2),r.scheduledPayment.toFixed(2),r.principal.toFixed(2),r.interest.toFixed(2),r.extra.toFixed(2),r.totalPrincipal.toFixed(2),r.ending.toFixed(2),r.totalPayment.toFixed(2)].join(","));const csv=[head.join(","),...lines].join("\n");const blob=new Blob(["\uFEFF"+csv],{type:"text/csv;charset=utf-8;"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="mortgage-amortization-schedule.csv";a.click();URL.revokeObjectURL(url);};
  const principalShare=housing>0?regularPayment/housing*100:0;
  return <section className="calculator" aria-labelledby="calculator-title">
    <div className="calc-heading"><p className="eyebrow">{stateName} home financing estimate</p><h2 id="calculator-title">{heading || "Mortgage payment & payoff calculator"}</h2><p className="muted">{description || "Explore your monthly housing cost, loan payoff timeline, and the impact of extra principal payments."}</p></div>
    <div className="calc-grid">
      <div className="fields">
        <div className="county-lookup full-field"><p className="field-title">County property tax lookup</p><div className="county-selects"><label>State<select value={selectedState} onChange={e=>{setSelectedState(e.target.value);setTaxEdited(false);}}><option value="">Choose a state</option>{states.map(s=><option key={s.abbr} value={s.abbr}>{s.name}</option>)}<option value="DC">District of Columbia</option></select></label><label>County<select value={selectedCounty?.countyFips||""} disabled={!selectedState||countyLoading||countyOptions.length===0} onChange={e=>{const c=countyOptions.find(x=>x.countyFips===e.target.value)||null;setSelectedCounty(c);setTaxEdited(false);}}><option value="">{countyLoading?"Loading counties…":selectedState?"Choose a county":"Choose a state first"}</option>{countyOptions.map(c=><option key={c.countyFips} value={c.countyFips}>{c.countyName}</option>)}</select></label></div>{countyLoading&&<small>Loading county tax estimates…</small>}{countyError&&<small role="status">{countyError}</small>}{selectedCounty&&<small className="county-note">{selectedCounty.countyName}: median annual property tax {selectedCounty.medianTax?money(selectedCounty.medianTax):"not published"}; median home value {selectedCounty.medianHomeValue?money(selectedCounty.medianHomeValue):"not published"}; {selectedCounty.rate!==null?`estimated ratio of medians ${selectedCounty.rate.toFixed(2)}%. The calculator scales this ratio to your home price.` : "an exact ratio cannot be calculated from the published Census interval."} This is a statistical estimate, not a parcel tax rate.</small>}<small>Source: <a href="https://taxmath.org/data/v11/" target="_blank" rel="noopener noreferrer">TaxMath v11 dataset (CC BY 4.0)</a>; underlying data: <a href="https://data.census.gov/table/ACSDT5Y2024.B25103" target="_blank" rel="noopener noreferrer">U.S. Census ACS B25103</a> and B25077.</small></div>
        <label>Home price ($)<input type="number" min="0" value={price} onChange={e=>priceChanged(Number(e.target.value))}/></label>
        <label>Down payment ($)<input type="number" min="0" max={price} value={Math.round(down)} onChange={e=>downChanged(Number(e.target.value))}/></label>
        <label className="full-field">Down payment ({downPct.toFixed(1)}%)<input type="range" min="0" max="100" step=".5" value={downPct} onChange={e=>pctChanged(Number(e.target.value))}/></label>
        <label>Interest rate (%)<input type="number" min="0" max="15" step=".125" value={rate} onChange={e=>setRate(clamp(Number(e.target.value),0,15))}/></label>
        <label>Loan term<select value={years} onChange={e=>setYears(Number(e.target.value))}><option value="30">30 years</option><option value="20">20 years</option><option value="15">15 years</option><option value="10">10 years</option><option value="5">5 years</option></select></label>
        <label>First payment month<input type="month" value={start} onChange={e=>setStart(e.target.value)}/></label>
        <label>Annual property tax ($)<input type="number" min="0" value={taxEdited?tax:benchmarkTax} onChange={e=>{setTax(clamp(Number(e.target.value),0,10000000));setTaxEdited(true);}}/><small>{activeTaxRate===undefined?"Enter the property tax from the listing or assessor.":`${selectedCounty?"County":"State"} benchmark: ${activeTaxRate.toFixed(2)}% estimated from Census medians. Edit to use the property's actual tax bill.`}</small></label>
        <label>Annual home insurance ($)<input type="number" min="0" value={insurance} onChange={e=>setInsurance(clamp(Number(e.target.value),0,1000000))}/></label>
        <label>Monthly PMI ($)<input type="number" min="0" value={pmi} onChange={e=>setPmi(clamp(Number(e.target.value),0,100000))}/></label>
        <label>Monthly HOA ($)<input type="number" min="0" value={hoa} onChange={e=>setHoa(clamp(Number(e.target.value),0,100000))}/></label>
        <label>Extra monthly principal ($)<input type="number" min="0" value={extraMonthly} onChange={e=>setExtraMonthly(clamp(Number(e.target.value),0,10000000))}/></label>
        <label>One-time extra payment ($)<input type="number" min="0" value={oneTime} onChange={e=>setOneTime(clamp(Number(e.target.value),0,100000000))}/><small>Applied with the first payment.</small></label>
      </div>
      <div className="result-panel">
        <span className="muted">Estimated monthly housing cost</span><strong className="total">{money(housing)}</strong>
        <div className="result-row"><span>Principal & interest</span><b>{money(regularPayment)}</b></div>
        <div className="result-row"><span>Property tax</span><b>{money(monthlyTax)}</b></div>
        <div className="result-row"><span>Home insurance</span><b>{money(monthlyInsurance)}</b></div>
        <div className="result-row"><span>PMI</span><b>{money(pmi)}</b></div>
        <div className="result-row"><span>HOA</span><b>{money(hoa)}</b></div>
        <div className="donut-wrap"><div className="donut" style={{background:`conic-gradient(#1457a6 0 ${principalShare}%,#2b9b78 ${principalShare}% ${principalShare+(housing?monthlyTax/housing*100:0)}%,#e1a43b ${principalShare+(housing?(monthlyTax+monthlyInsurance)/housing*100:0)}%,#a6b3c1 100%)`}}/><div><b>Monthly cost breakdown</b><small>Principal & interest make up {principalShare.toFixed(1)}% of this estimate.</small></div></div>
        <hr/><div className="result-row"><span>Loan amount</span><b>{money(loan)}</b></div><div className="result-row"><span>Loan-to-value (LTV)</span><b>{price?((loan/price)*100).toFixed(1):"0.0"}%</b></div>
        <div className="result-row"><span>Standard total interest</span><b>{money(standard.totalInterest)}</b></div><div className="result-row"><span>Interest with extra payments</span><b>{money(accelerated.totalInterest)}</b></div>
        <div className="result-row"><span>Interest saved</span><b className="saving">{money(savedInterest)}</b></div><div className="result-row"><span>Estimated payoff</span><b>{payoffDate} · {accelerated.payoffMonths} payments</b></div>
        <p className="fine">The regular monthly payment remains the scheduled P&I amount. Extra payments shorten the payoff timeline; taxes, insurance, PMI, and HOA are not included in loan-interest calculations.</p>
      </div>
    </div>
    <div className="schedule-section">
      <div className="schedule-heading"><div><h3>Amortization schedule</h3><p className="muted">Monthly payment detail and annual totals based on your current inputs.</p></div><div className="schedule-actions"><button type="button" onClick={exportCsv}>Download CSV</button><button type="button" onClick={()=>window.print()}>Print schedule</button></div></div>
      <div className="schedule-controls"><div className="view-toggle"><button type="button" className={view==="monthly"?"active":""} onClick={()=>{setView("monthly");setPage(0);}}>Monthly</button><button type="button" className={view==="annual"?"active":""} onClick={()=>{setView("annual");setPage(0);}}>Annual summary</button></div><label>Filter year<select value={yearFilter} onChange={e=>{setYearFilter(e.target.value);setPage(0);}}><option value="all">All years</option>{yearsAvailable.map(y=><option key={y} value={y}>{y}</option>)}</select></label></div>
      <div className="table-scroll"><table><thead><tr>{view==="monthly"?<><th>Payment</th><th>Date</th><th>Beginning balance</th><th>Principal</th><th>Interest</th><th>Extra principal</th><th>Ending balance</th></>:<><th>Year</th><th>Principal</th><th>Interest</th><th>Extra principal</th><th>Total payments</th><th>Ending balance</th></>}</tr></thead><tbody>{view==="monthly"?pageRows.map(r=><tr key={r.month}><td>{r.month}</td><td>{r.date}</td><td>{money(r.beginning)}</td><td>{money(r.principal)}</td><td>{money(r.interest)}</td><td>{money(r.extra)}</td><td>{money(r.ending)}</td></tr>):visibleAnnual.map(r=><tr key={r.year}><td>{r.year}</td><td>{money(r.principal)}</td><td>{money(r.interest)}</td><td>{money(r.extra)}</td><td>{money(r.payments)}</td><td>{money(r.ending)}</td></tr>)}</tbody></table></div>
      {view==="monthly"&&<div className="pagination"><span>Showing {visibleRows.length?Math.min(page*pageSize+1,visibleRows.length):0}–{Math.min((page+1)*pageSize,visibleRows.length)} of {visibleRows.length} payments</span><div><button type="button" disabled={page===0} onClick={()=>setPage(p=>Math.max(0,p-1))}>Previous</button><button type="button" disabled={page>=pageCount-1} onClick={()=>setPage(p=>Math.min(pageCount-1,p+1))}>Next</button></div></div>}
      <p className="fine">Estimates assume a fixed interest rate and monthly payments. A one-time extra payment is applied with payment one. Your servicer may apply additional principal differently. PMI cancellation is not modeled automatically; enter your estimated monthly PMI manually.</p>
    </div>
  </section>;
}
