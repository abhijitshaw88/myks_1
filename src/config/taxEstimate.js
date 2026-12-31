// Ordinary slab-rate income only; all amounts are rupees, before tax credits.
export const YEARS = {
  '2026-27': {label:'TY 2026–27 · Income-tax Act, 2025', newSlabs:[[400000,0],[800000,.05],[1200000,.10],[1600000,.15],[2000000,.20],[2400000,.25],[Infinity,.30]], rebateLimit:1200000, rebateMax:60000, standardNew:75000, marginal:true},
  '2025-26': {label:'FY 2025–26 · AY 2026–27 · Income-tax Act, 1961', newSlabs:[[400000,0],[800000,.05],[1200000,.10],[1600000,.15],[2000000,.20],[2400000,.25],[Infinity,.30]], rebateLimit:1200000, rebateMax:60000, standardNew:75000,marginal:true},
  '2024-25': {label:'FY 2024–25 · AY 2025–26 · Income-tax Act, 1961', newSlabs:[[300000,0],[700000,.05],[1000000,.10],[1200000,.15],[1500000,.20],[Infinity,.30]], rebateLimit:700000, rebateMax:25000, standardNew:75000,marginal:true},
  '2023-24': {label:'FY 2023–24 · AY 2024–25 · Income-tax Act, 1961', newSlabs:[[300000,0],[600000,.05],[900000,.10],[1200000,.15],[1500000,.20],[Infinity,.30]], rebateLimit:700000, rebateMax:25000, standardNew:50000,marginal:true},
};
export function slabTax(amount,slabs){let prior=0,total=0;for(const [end,rate] of slabs){if(amount<=prior) break;total+=Math.max(0,Math.min(amount,end)-prior)*rate;prior=end;}return total;}
export function estimate({year,regime,resident,age,salary,other,oldDeductions=0,newDeductions=0}){
  const rules=YEARS[year]; if(!rules||!['old','new'].includes(regime)||typeof resident!=='boolean'||!['under60','60to79','80plus'].includes(age)) throw Error('Choose a supported year, residence, and age.');
  if(![salary,other,oldDeductions,newDeductions].every(n=>Number.isFinite(n)&&n>=0&&Number.isSafeInteger(n))) throw Error('Enter non-negative whole rupees.');
  const standard=Math.min(salary,regime==='new'?rules.standardNew:50000);
  const gross=salary+other-standard;
  const deductions=regime==='new'?newDeductions:oldDeductions;
  if(deductions>gross) throw Error('Deductions cannot exceed income after standard deduction.');
  const taxable=Math.round((gross-deductions)/10)*10;
  if(taxable>5000000) throw Error('Above ₹50 lakh, use the official calculator for surcharge and marginal relief.');
  const exemption=resident&&age==='80plus'?500000:resident&&age==='60to79'?300000:250000;
  const slabs=regime==='new'?rules.newSlabs:[[exemption,0],[500000,.05],[1000000,.20],[Infinity,.30]];
  const baseTax=slabTax(taxable,slabs);
  let rebate=0,relief=0;
  if(resident){
    if(regime==='old'&&taxable<=500000) rebate=Math.min(baseTax,12500);
    if(regime==='new'){if(taxable<=rules.rebateLimit) rebate=Math.min(baseTax,rules.rebateMax); else if(rules.marginal) relief=Math.max(0,baseTax-(taxable-rules.rebateLimit));}
  }
  const net=baseTax-rebate-relief,cess=net*.04;
  return {standard,deductions,taxable,baseTax,rebate,relief,cess,total:Math.round((net+cess)/10)*10,slabs};
}
