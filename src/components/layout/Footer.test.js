import {render,screen,within} from '@testing-library/react';
import {MemoryRouter} from 'react-router-dom';
import Footer from './Footer';
test('footer has concise groups, six accessible social links and direct contacts without a WhatsApp enquiry number',()=>{
 render(<MemoryRouter future={{v7_startTransition:true,v7_relativeSplatPath:true}}><Footer/></MemoryRouter>);
 expect(within(screen.getByRole('navigation',{name:'Footer services'})).getAllByRole('link')).toHaveLength(8);
 expect(screen.getByRole('link',{name:'info@myks.co.in'})).toHaveAttribute('href','mailto:info@myks.co.in');
 expect(screen.getByRole('link',{name:'033 3595 6974'})).toHaveAttribute('href','tel:03335956974');
 for(const label of ['Instagram','WhatsApp Channel','Telegram','LinkedIn','X (Twitter)','Facebook'])expect(screen.getByRole('link',{name:label})).toHaveAttribute('target','_blank');
 expect(screen.queryByText(/79807 19723/)).not.toBeInTheDocument();
 expect(screen.getByRole('link',{name:'Compliance calendar'})).toHaveAttribute('href','/#tax-calendar');
});