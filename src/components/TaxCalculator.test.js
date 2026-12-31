import {render,screen,fireEvent,within} from '@testing-library/react';
import {MemoryRouter} from 'react-router-dom';
import TaxCalculator from './TaxCalculator';
test('simple income prompts display comparison chart and detailed calculations without changing the engine',()=>{
 render(<MemoryRouter future={{v7_startTransition:true,v7_relativeSplatPath:true}}><TaxCalculator/></MemoryRouter>);
 expect(screen.getByText('No estimate calculated yet.')).toBeInTheDocument();
 fireEvent.change(screen.getByLabelText('Annual salary / eligible pension'),{target:{value:'1200000'}});
 fireEvent.click(screen.getByRole('checkbox'));
 expect(screen.getByText('New regime has lower estimated tax')).toBeInTheDocument();
 const chart=screen.getByRole('group',{name:'Estimated annual income tax comparison'});
 expect(within(chart).getByText('₹0')).toBeInTheDocument();
 expect(screen.getByRole('heading',{name:'Detailed tax calculation'})).toBeInTheDocument();
 fireEvent.click(screen.getByRole('button',{name:'Reset'}));
 expect(screen.getByText('No estimate calculated yet.')).toBeInTheDocument();
});