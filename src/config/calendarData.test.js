import {calendarEntries,deadlineKey,mergeReviewedDeadlines,isOfficialSource} from './calendarData';
test('published reviewed deadline replaces baseline date; drafts and unofficial sources cannot change it',()=>{
 const row=calendarEntries.find(r=>r[2].startsWith('AOC-4 family'));
 const update={id:'fictional',kind:'deadline',category:'MCA / ROC',published:true,dueDate:'2027-01-05',title:row[2],body:'Synthetic extension test only',source:'https://www.mca.gov.in/',replaces:deadlineKey(row),updatedAt:'2026-12-31T10:00:00Z'};
 expect(mergeReviewedDeadlines([{...update,published:false}])).toContainEqual(row);
 expect(mergeReviewedDeadlines([{...update,source:'https://mca.gov.in.example.invalid/'}])).toContainEqual(row);
 const merged=mergeReviewedDeadlines([update]);expect(merged).not.toContainEqual(row);expect(merged.find(r=>r[2]===row[2])[0]).toBe('2027-01-05');
 expect(isOfficialSource('https://www.mca.gov.in@evil.invalid')).toBe(false);
 expect(isOfficialSource('https://www.mca.gov.in/')).toBe(true);
});
test('current TCS deadline and December annual GST obligations have verified official references',()=>{
 const tcs=calendarEntries.filter(row=>row[2]==='Quarterly TCS statement');
 expect(tcs).toHaveLength(1);
 expect(tcs[0][0]).toBe('2027-01-31');
 expect(tcs[0][4]).toContain('/from143-um');
 expect(calendarEntries.filter(row=>row[0]==='2026-12-31'&&row[1]==='GST').map(row=>row[2])).toEqual(expect.arrayContaining(['GSTR-9 annual return','GSTR-9C reconciliation statement']));
 expect(calendarEntries.filter(row=>row[2]==='Form 127 seller filing').map(row=>row[0])).toEqual(['2026-12-07','2027-01-07']);
 expect(calendarEntries.every(row=>isOfficialSource(row[4]))).toBe(true);
});