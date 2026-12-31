import {render,screen,fireEvent} from '@testing-library/react';
import {MemoryRouter} from 'react-router-dom';
import App from '../../App';
jest.mock('../content/usePublicContent',()=>()=>({items:[],loaded:true}));
const routes=[
 ['/services/itr','Income Tax Return Filing Services'],
 ['/services/gst','GST Registration & Filing Services'],
 ['/services/tds','TDS / TCS Compliance Services'],
 ['/services/tax-planning','Tax Planning & Advisory'],
 ['/services/notice','Tax Notice & Assessment Assistance'],
 ['/partner-planning','Corporate Tie-up & Business Compliance'],
 ['/services/mca','MCA / ROC & Company Incorporation Services'],
 ['/services/tax-audit','Tax Audit & Financial Statement Support'],
 ['/news','Stay informed. Stay prepared.'],
 ['/resources','The right information. The right tax period.'],
 ['/tax-calculator','Compare your income tax.'],
 ['/contact','Let’s discuss your next step.']
];
function mount(url){jest.spyOn(window,'scrollTo').mockImplementation(()=>{});return render(<MemoryRouter initialEntries={[url]} future={{v7_startTransition:true,v7_relativeSplatPath:true}}><App/></MemoryRouter>);}
afterEach(()=>jest.restoreAllMocks());
test.each(routes)('page %s renders its professional heading', (url,title)=>{mount(url);expect(screen.getByRole('heading',{level:1,name:title})).toBeInTheDocument();});
test('existing GST plan prices and working enquiry links',()=>{mount('/services/gst');expect(screen.getByText('₹3,499')).toBeInTheDocument();expect(screen.getByText('₹12,000 yearly / ₹1,500 monthly')).toBeInTheDocument();expect(screen.getByText('₹24,000 yearly / ₹2,500 monthly')).toBeInTheDocument();const links=screen.getAllByRole('link',{name:'Request quote →'});expect(links[0]).toHaveAttribute('href','/contact?service=GST%20Registration');fireEvent.click(links[0]);expect(screen.getByLabelText('Service *')).toHaveValue('GST Registration');});
test('local contact form does not transmit a test enquiry',()=>{mount('/contact?service=GST%20Registration');fireEvent.change(screen.getByLabelText('Full name *'),{target:{value:'Fictional User'}});fireEvent.change(screen.getByLabelText('Email *'),{target:{value:'fictional@example.invalid'}});fireEvent.change(screen.getByLabelText('Phone *'),{target:{value:'9999999999'}});fireEvent.change(screen.getByLabelText('Brief requirements *'),{target:{value:'Fictional test enquiry'}});fireEvent.click(screen.getByRole('button',{name:'Send enquiry →'}));expect(screen.getByRole('status')).toHaveTextContent('Local preview only. No enquiry has been sent.');});

test.each(routes.slice(0,8))('service %s has expanded client FAQs', (url)=>{mount(url);expect(document.querySelectorAll('.faq-groups details').length).toBe(14);});
