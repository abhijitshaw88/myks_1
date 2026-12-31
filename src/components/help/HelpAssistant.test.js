import {render,screen,fireEvent} from '@testing-library/react';
import {MemoryRouter} from 'react-router-dom';
import HelpAssistant from './HelpAssistant';
import {findHelp,isSensitive} from './helpAnswers';

test('all main routes are discoverable without an AI service',()=>{
 expect(findHelp('GST registration').links[0].href).toBe('/services/gst');
 expect(findHelp('Private Limited Company').links[0].href).toBe('/services/mca');
 expect(findHelp('Tax audit').links[0].href).toBe('/services/tax-audit');
 expect(findHelp('Upcoming deadlines').links[0].href).toBe('/#tax-calendar');
 expect(findHelp('myKarBook').links[0].href).toBe('https://invoices.myks.co.in/');
 expect(findHelp('GST documents').title).toMatch(/Document checklist/);
 expect(findHelp('random irrelevant question').title).toBe('Let us help you directly');
 expect(isSensitive('ABCDE1234F')).toBe(true);
});
test('visitor can open, ask, navigate and close the browser-only assistant',()=>{
 Element.prototype.scrollIntoView=jest.fn();
 render(<MemoryRouter future={{v7_startTransition:true,v7_relativeSplatPath:true}}><HelpAssistant/></MemoryRouter>);
 fireEvent.click(screen.getByRole('button',{name:'Open help assistant'}));
 fireEvent.click(screen.getByRole('button',{name:'Private Limited Company'}));
 expect(screen.getByRole('link',{name:/View service and FAQs/})).toHaveAttribute('href','/services/mca');
 fireEvent.change(screen.getByRole('textbox',{name:'Ask a general question'}),{target:{value:'ABCDE1234F'}});
 fireEvent.click(screen.getByRole('button',{name:'Send question'}));
 expect(screen.getByText('Private information omitted')).toBeInTheDocument();
 expect(screen.queryByText('ABCDE1234F')).not.toBeInTheDocument();
 fireEvent.click(screen.getByRole('button',{name:'Close help assistant'}));
 expect(screen.queryByRole('region',{name:'myKarSahayak help assistant'})).not.toBeInTheDocument();
});
