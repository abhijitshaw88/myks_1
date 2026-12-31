import {render,screen,fireEvent} from '@testing-library/react';
import {MemoryRouter} from 'react-router-dom';
import ServiceFinder from './ServiceFinder';
test('customer profile changes the enquiry and service links',()=>{
 render(<MemoryRouter future={{v7_startTransition:true,v7_relativeSplatPath:true}}><ServiceFinder/></MemoryRouter>);
 expect(screen.getByRole('heading',{name:'Get help filing your personal ITR'})).toBeInTheDocument();
 fireEvent.click(screen.getByRole('button',{name:/Trader \/ Business owner/}));
 expect(screen.getByRole('heading',{name:'Keep business tax and GST on track'})).toBeInTheDocument();
 expect(screen.getByRole('link',{name:'Request assistance →'})).toHaveAttribute('href','/contact?service=GST%20Registration%20%26%20Filing');
 fireEvent.click(screen.getByRole('button',{name:/Received a tax notice/}));
 expect(screen.getByRole('link',{name:'View service & plans'})).toHaveAttribute('href','/services/notice');
});