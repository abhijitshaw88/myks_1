import {safeReferenceUrl} from './referenceUrl';
test('allows a single clean official URL including encoded spaces',()=>{
 expect(safeReferenceUrl('https://www.incometax.gov.in/iec/foportal/newdownloads/form1/of%20fast-ds-faq')).toBe('https://www.incometax.gov.in/iec/foportal/newdownloads/form1/of%20fast-ds-faq');
 expect(safeReferenceUrl('https://www.mca.gov.in/bin/ebook/dms/getdocument?doc=123&type=open#page=1')).not.toBeNull();
});
test('rejects duplicate pasted URLs, markdown, non HTTPS and credentials',()=>{
 expect(safeReferenceUrl('https://www.incometax.gov.in/iec/foportal/of%20fast-ds-faq%20(https://www.incometax.gov.in/iec/foportal/of%20fast-ds-faq)')).toBeNull();
 for(const bad of ['[link](https://example.com)','http://example.com','https://user:pw@example.com','javascript:alert(1)'])expect(safeReferenceUrl(bad)).toBeNull();
});
