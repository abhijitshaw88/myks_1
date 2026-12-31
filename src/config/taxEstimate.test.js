import { estimate } from './taxEstimate';
const base={year:'2026-27',regime:'new',resident:true,age:'under60',salary:0,other:0};
const calc=(other,more={})=>estimate({...base,other,...more});
test('TY 2026–27 ordinary new regime has full rebate at 12 lakh and salary 12.75 lakh',()=>{expect(calc(1200000).total).toBe(0);expect(calc(0,{salary:1275000}).total).toBe(0);});
test('marginal relief above rebate threshold and cess',()=>{expect(calc(1210000).relief).toBe(51500);expect(calc(1210000).total).toBe(10400);expect(calc(1600000).total).toBe(124800);});
test('same income no resident rebate for nonresident',()=>expect(calc(1200000,{resident:false}).total).toBe(62400));
test('old regime reflects age and rebate',()=>{expect(calc(500000,{regime:'old'}).total).toBe(0);expect(calc(1000000,{regime:'old',age:'80plus'}).total).toBe(104000);expect(calc(1000000,{regime:'old',resident:false,age:'80plus'}).total).toBe(117000);});
test('historical year changes slabs and standard deduction',()=>{expect(calc(700000,{year:'2024-25'}).total).toBe(0);expect(calc(1000000,{year:'2024-25'}).total).toBe(52000);expect(calc(0,{salary:600000,year:'2023-24'}).standard).toBe(50000);});
test('rejects surcharge and invalid deductions',()=>{expect(()=>calc(5000010)).toThrow();expect(()=>calc(10,{newDeductions:11})).toThrow();expect(()=>calc(-1)).toThrow();});
