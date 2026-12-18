import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

const output = resolve('public/data/county-property-tax.json');
const sourceUrl = process.env.COUNTY_TAX_CSV_URL || 'https://propertytaxcounty.com/downloads/property-tax-by-county.csv';
const localCsvFile = process.env.COUNTY_TAX_CSV_FILE;
const stateRows = [
  ['AL','Alabama'],['AK','Alaska'],['AZ','Arizona'],['AR','Arkansas'],['CA','California'],['CO','Colorado'],['CT','Connecticut'],['DE','Delaware'],['FL','Florida'],['GA','Georgia'],['HI','Hawaii'],['ID','Idaho'],['IL','Illinois'],['IN','Indiana'],['IA','Iowa'],['KS','Kansas'],['KY','Kentucky'],['LA','Louisiana'],['ME','Maine'],['MD','Maryland'],['MA','Massachusetts'],['MI','Michigan'],['MN','Minnesota'],['MS','Mississippi'],['MO','Missouri'],['MT','Montana'],['NE','Nebraska'],['NV','Nevada'],['NH','New Hampshire'],['NJ','New Jersey'],['NM','New Mexico'],['NY','New York'],['NC','North Carolina'],['ND','North Dakota'],['OH','Ohio'],['OK','Oklahoma'],['OR','Oregon'],['PA','Pennsylvania'],['RI','Rhode Island'],['SC','South Carolina'],['SD','South Dakota'],['TN','Tennessee'],['TX','Texas'],['UT','Utah'],['VT','Vermont'],['VA','Virginia'],['WA','Washington'],['WV','West Virginia'],['WI','Wisconsin'],['WY','Wyoming'],['DC','District of Columbia']
];
const stateByName = new Map(stateRows.map(([abbr,name]) => [name.toLowerCase(), {abbr,name}]));
const stateByAbbr = new Map(stateRows.map(([abbr,name]) => [abbr.toLowerCase(), {abbr,name}]));

function parseCsv(text) {
  const rows=[]; let row=[], field='', quoted=false;
  for(let i=0;i<text.length;i++){
    const c=text[i];
    if(quoted){ if(c==='"' && text[i+1]==='"'){field+='"';i++;} else if(c==='"') quoted=false; else field+=c; }
    else if(c==='"') quoted=true;
    else if(c===','){row.push(field);field='';}
    else if(c==='\n'){row.push(field.replace(/\r$/,''));rows.push(row);row=[];field='';}
    else field+=c;
  }
  if(field.length||row.length){row.push(field.replace(/\r$/,''));rows.push(row);}
  return rows;
}
const norm = s => String(s||'').toLowerCase().replace(/[^a-z0-9]+/g,'_').replace(/^_|_$/g,'');
function pick(headers, exact, includes=[]) {
  for(const name of exact){const i=headers.findIndex(h=>norm(h)===name);if(i>=0)return i;}
  for(const words of includes){const i=headers.findIndex(h=>{const n=norm(h);return words.every(w=>n.includes(w))&&!n.includes('moe')&&!n.includes('margin')&&!n.includes('bound')&&!n.includes('source');});if(i>=0)return i;}
  return -1;
}
function number(value){
  const s=String(value??'').trim();
  if(!s || /[<>+]|at least|or more|less than|\*/i.test(s))return null;
  const n=Number(s.replace(/[$,%\s,]/g,''));
  return Number.isFinite(n)&&n>0?n:null;
}
function slug(s){return String(s).toLowerCase().replace(/ county$| parish$| borough$| census area$| municipality$/i,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');}

async function main(){
  if(existsSync(output) && process.env.FORCE_COUNTY_TAX_REFRESH!=='1' && !process.argv.includes('--force')){
    console.log(`Using existing ${output}. Set FORCE_COUNTY_TAX_REFRESH=1 to refresh.`); return;
  }
  let csvText;
  if(localCsvFile){
    console.log(`Reading county property-tax CSV from local file ${localCsvFile}`);
    csvText=readFileSync(resolve(localCsvFile),'utf8');
  } else {
    console.log(`Downloading county property-tax dataset from ${sourceUrl}`);
    const response=await fetch(sourceUrl,{headers:{'user-agent':'Mozilla/5.0 (compatible; US-Mortgage-Calculator/1.0; data attribution: Property Tax County)'}});
    if(!response.ok){
      throw new Error(`County dataset download failed: HTTP ${response.status}. The upstream CSV host may block automated requests. Download the CSV in a browser and set COUNTY_TAX_CSV_FILE=./path/to/file.csv, or set COUNTY_TAX_CSV_URL to another compatible CSV source.`);
    }
    csvText=await response.text();
  }
  let rows=parseCsv(csvText);
  if(rows.length<2)throw new Error('County dataset is empty.');
  // Property Tax County adds a one-line source note before the CSV header.
  const headerRowIndex=rows.findIndex(r=>r.some(c=>norm(c)==='fips') && r.some(c=>norm(c)==='county'));
  if(headerRowIndex>0) rows=rows.slice(headerRowIndex);
  const headers=rows[0].map(norm);
  const stateIndex=pick(headers,['state_name','state','state_abbr','state_code'],[['state']]);
  const countyIndex=pick(headers,['county','county_name','name'],[['county']]);
  const stateAbbrIndex=pick(headers,['state_abbr','state_code','postal']);
  const stateFipsIndex=pick(headers,['state_fips','statefp']);
  const countyFipsIndex=pick(headers,['county_fips','countyfp']);
  const geoidIndex=pick(headers,['geoid','fips','county_geoid']);
  const taxIndex=pick(headers,['median_tax_bill_usd','median_real_estate_taxes_paid_usd','median_tax_usd','median_tax_paid_usd','median_tax_bill','median_real_estate_taxes_paid','median_property_tax'],[['median','tax'],['median','property','tax']]);
  const valueIndex=pick(headers,['median_home_value_usd','median_owner_occupied_home_value_usd','median_value_usd','median_home_value','median_home_value_usd','median_home_value','median_home_value'],[['median','home','value'],['median','value']]);
  if(stateIndex<0||countyIndex<0||taxIndex<0||valueIndex<0){
    throw new Error(`Unrecognized county CSV columns. Headers found: ${headers.join(', ')}`);
  }
  const counties=[];
  for(const cells of rows.slice(1)){
    if(!cells.length)continue;
    const stateRaw=String(cells[stateIndex]||'').trim();
    const abbrRaw=stateAbbrIndex>=0?String(cells[stateAbbrIndex]||'').trim():'';
    const state=stateByAbbr.get((abbrRaw||stateRaw).toLowerCase())||stateByName.get(stateRaw.toLowerCase());
    if(!state)continue;
    const countyRaw=String(cells[countyIndex]||'').trim(); if(!countyRaw)continue;
    const countyName=countyRaw.replace(/,\s*[^,]+$/,'').trim();
    const rawTax=number(cells[taxIndex]);
    const rawHomeValue=number(cells[valueIndex]);
    // ACS detailed-table top/bottom codes are interval bounds, not exact medians.
    const medianTax=(rawTax===199||rawTax===10001)?null:rawTax;
    const medianHomeValue=(rawHomeValue!==null&&rawHomeValue>=2000000)?null:rawHomeValue;
    const rate=medianTax&&medianHomeValue?medianTax/medianHomeValue*100:null;
    let fips='';
    if(geoidIndex>=0){const g=String(cells[geoidIndex]||'').replace(/\D/g,'');if(g.length>=5)fips=g.slice(-5);}
    if(!fips&&stateFipsIndex>=0&&countyFipsIndex>=0){const sf=String(cells[stateFipsIndex]||'').replace(/\D/g,'').padStart(2,'0');const cf=String(cells[countyFipsIndex]||'').replace(/\D/g,'').padStart(3,'0');if(sf.length===2&&cf.length===3)fips=sf+cf;}
    if(!fips)fips=`${state.abbr}-${slug(countyName)}`;
    counties.push({stateAbbr:state.abbr,stateName:state.name,countyName,countyFips:fips,medianTax,medianHomeValue,rate});
  }
  if(counties.length<2500)throw new Error(`Only ${counties.length} county records were parsed; refusing to write an incomplete dataset. Check the CSV schema.`);
  counties.sort((a,b)=>a.stateName.localeCompare(b.stateName)||a.countyName.localeCompare(b.countyName));
  mkdirSync(dirname(output),{recursive:true});
  writeFileSync(output,JSON.stringify({source:'Property Tax County, based on U.S. Census Bureau ACS 2020–2024 5-year estimates; attribution link required',sourceUrl:'https://propertytaxcounty.com/data/',dataVintage:'2020–2024 ACS 5-year',releaseDate:new Date().toISOString().slice(0,10),recordCount:counties.length,counties}));
  console.log(`Wrote ${counties.length} county-equivalent records to ${output}`);
}
main().catch(error=>{console.error(error);if(process.argv.includes('--optional')){console.warn('Continuing without county data for this local development session.');process.exit(0);}process.exit(1);});
