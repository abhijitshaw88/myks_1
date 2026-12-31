import { render, screen, fireEvent, within } from '@testing-library/react';
import { MemoryRouter, useLocation } from 'react-router-dom';
import Header from './Header';

function CurrentRoute() {
  return <output data-testid="route">{useLocation().pathname}</output>;
}

function mountHeader() {
  return render(<MemoryRouter><Header /><CurrentRoute /></MemoryRouter>);
}

test('desktop services can be opened by activation, include tax planning, and close after navigation', () => {
  mountHeader();
  const button = screen.getByRole('button', { name: 'Services' });
  expect(button).toHaveAttribute('aria-expanded', 'false');
  expect(screen.queryByRole('link', { name: 'Tax Planning' })).not.toBeInTheDocument();
  fireEvent.click(button);
  expect(button).toHaveAttribute('aria-expanded', 'true');
  fireEvent.click(screen.getByRole('link', { name: 'Tax Planning' }));
  expect(screen.getByTestId('route')).toHaveTextContent('/services/tax-planning');
  expect(button).toHaveAttribute('aria-expanded', 'false');
});

test('desktop services closes with Escape and returns focus', () => {
  mountHeader();
  const button = screen.getByRole('button', { name: 'Services' });
  fireEvent.click(button);
  const link = screen.getByRole('link', { name: 'GST Services' });
  link.focus();
  fireEvent.keyDown(link, { key: 'Escape' });
  expect(button).toHaveFocus();
  expect(button).toHaveAttribute('aria-expanded', 'false');
});

test('mobile services exposes all five services and closes after selection', () => {
  mountHeader();
  fireEvent.click(screen.getByRole('button', { name: 'Toggle menu' }));
  const drawer = document.getElementById('mobile-navigation');
  fireEvent.click(within(drawer).getByRole('button', { name: 'Services' }));
  const mobileServices = within(drawer).getByRole('button', { name: 'GST Services' });
  expect(within(drawer).getByRole('button', { name: 'ITR Filing' })).toBeInTheDocument();
  expect(within(drawer).getByRole('button', { name: 'TDS/TCS Compliance' })).toBeInTheDocument();
  expect(within(drawer).getByRole('button', { name: 'Notice Handling' })).toBeInTheDocument();
  expect(within(drawer).getByRole('button', { name: 'Tax Planning' })).toBeInTheDocument();
  expect(within(drawer).getByRole('button', { name: 'MCA / ROC & Company Registration' })).toBeInTheDocument();
  expect(within(drawer).getByRole('button', { name: 'Tax Audit Support' })).toBeInTheDocument();
  fireEvent.click(mobileServices);
  expect(screen.getByTestId('route')).toHaveTextContent('/services/gst');
  expect(document.getElementById('mobile-navigation')).toBeNull();
});

test('all seven services have correct links and outside activation closes menu', () => {
  mountHeader();
  const button = screen.getByRole('button',{name:'Services'});
  fireEvent.click(button);
  const menu = document.getElementById('desktop-services-menu');
  const links = {'ITR Filing':'itr','GST Services':'gst','TDS/TCS Compliance':'tds','Notice Handling':'notice','Tax Planning':'tax-planning','MCA / ROC & Company Registration':'mca','Tax Audit Support':'tax-audit'};
  Object.entries(links).forEach(([name,slug]) => expect(within(menu).getByRole('link',{name})).toHaveAttribute('href',`/services/${slug}`));
  expect(within(menu).getByRole('link',{name:'Get guidance'})).toHaveAttribute('href','/contact');
  fireEvent.mouseDown(screen.getByRole('link',{name:'Home'}));
  expect(button).toHaveAttribute('aria-expanded','false');
});
