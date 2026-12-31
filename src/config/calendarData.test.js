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