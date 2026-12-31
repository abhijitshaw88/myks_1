import {render,screen,fireEvent} from '@testing-library/react';
import {MemoryRouter} from 'react-router-dom';
import TaxCalendar,{istDate} from './TaxCalendar';
test('calendar switches to January in India time and filters dated entries',()=>{
 expect(istDate(new Date('2026-12-31T18:30:00Z'))).toBe('2027-01-01');
 render(<MemoryRouter future={{v7_startTransition:true,v7_relativeSplatPath:true}}><TaxCalendar now={new Date('2026-12-31T10:00:00Z')}/></MemoryRouter>);
 expect(screen.getByRole('heading',{name:'December 2026 deadlines'})).toBeInTheDocument();
 expect(screen.getByText('FAST-DS 2026 declaration')).toBeInTheDocument();
 fireEvent.click(screen.getByRole('button',{name:'Next month'}));
 expect(screen.getByRole('heading',{name:'January 2027 deadlines'})).toBeInTheDocument();
 fireEvent.click(screen.getByRole('button',{name:'GST'}));
 expect(screen.getByText('GSTR-3B — monthly')).toBeInTheDocument();
 expect(screen.queryByText('Quarterly TDS statements')).not.toBeInTheDocument();
 fireEvent.click(screen.getByRole('button',{name:'20 Jan 2027, 1 deadline'}));
 expect(screen.getByRole('heading',{name:'20 Jan 2027 deadlines'})).toBeInTheDocument();
 expect(screen.getByRole('link',{name:'View official tax calendar ↗'})).toHaveAttribute('href','https://www.incometaxindia.gov.in/tax-calendar');
});
test('MCA category displays the two verified fee relaxation dates and official circular',()=>{
 render(<MemoryRouter future={{v7_startTransition:true,v7_relativeSplatPath:true}}><TaxCalendar now={new Date('2026-12-31T10:00:00Z')}/></MemoryRouter>);
 fireEvent.click(screen.getByRole('button',{name:'MCA / ROC'}));
 expect(screen.getByRole('heading',{name:/AOC-4 family/})).toBeInTheDocument();
 expect(screen.getByRole('link',{name:'Official reference ↗'})).toHaveAttribute('href','https://www.mca.gov.in/bin/ebook/dms/getdocument?doc=Njk5ODUwMzkx&docCategory=Circulars&type=open#page=1');
 fireEvent.click(screen.getByRole('button',{name:'Next month'}));
 expect(screen.getByRole('heading',{name:/MGT-7 \/ MGT-7A/})).toBeInTheDocument();
});