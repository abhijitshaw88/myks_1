import { greetingDuration, GREETING_START, GREETING_END } from './newYearGreeting';
test('greeting only on 1 January 2027 IST',()=>{
 expect(greetingDuration(GREETING_START-1)).toBe(0);
 expect(greetingDuration(GREETING_START)).toBe(2500);
 expect(greetingDuration(Date.parse('2027-01-01T00:00:00Z'))).toBe(2500);
 expect(greetingDuration(GREETING_END-1000)).toBe(1000);
 expect(greetingDuration(GREETING_END)).toBe(0);
 expect(greetingDuration(GREETING_END+1)).toBe(0);
 expect(greetingDuration(NaN)).toBe(0);
});
