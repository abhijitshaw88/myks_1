import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

jest.mock('./components/content/usePublicContent', () => () => ({items:[], loaded:true}));

test('homepage has full brand, app install, myKarBook link and updated WhatsApp links', () => {
  const scroll = jest.spyOn(window, 'scrollTo').mockImplementation(() => {});
  try {
    render(<MemoryRouter initialEntries={['/']} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}><App /></MemoryRouter>);
    expect(screen.getByRole('link', { name: 'myKarSahayak home' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Install App' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Manage your business with myKarBook' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Explore myKarBook/ })).toHaveAttribute('href', 'https://invoices.myks.co.in/');
    const wa = screen.getAllByRole('link').filter(link => link.getAttribute('href')?.startsWith('https://wa.me/'));
    expect(wa).toHaveLength(1);
    expect(screen.getByRole('img',{name:'myKarSahayak'})).toHaveAttribute('src','/mykarsahayak-wordmark.png');
    expect(screen.getByRole('img',{name:'myKarSahayak circular tax and compliance artwork'})).toHaveAttribute('src','/mykarsahayak-circular-hero.png');
    expect(screen.getByRole('img',{name:'myKarSahayak circular tax and compliance artwork'}).closest('picture').querySelector('source')).toHaveAttribute('srcset','/mykarsahayak-circular-hero.webp');
    wa.forEach(link => expect(link.getAttribute('href')).toMatch(/^https:\/\/wa\.me\/917980719723\?/));
    expect(screen.getByText(/myKarSahayak\. All rights reserved/)).toBeInTheDocument();
  } finally { scroll.mockRestore(); }
});

test('private /admin redirects to guarded content workspace without public navigation or admin data fetch', async () => {
  const originalFetch=global.fetch;
  global.fetch=jest.fn().mockResolvedValue({ok:true,headers:{get:()=> 'application/json'},json:async()=>({paired:false,authenticated:false,enrollmentAvailable:false,retryAfterSeconds:0})});
  try {
    render(<MemoryRouter initialEntries={['/admin']} future={{v7_startTransition:true,v7_relativeSplatPath:true}}><App/></MemoryRouter>);
    expect(await screen.findByRole('heading',{name:'This browser is not paired'})).toBeInTheDocument();
    expect(screen.queryByRole('link',{name:'Home'})).not.toBeInTheDocument();
    expect(screen.queryByRole('heading',{name:'Create content'})).not.toBeInTheDocument();
    await waitFor(()=>expect(global.fetch).toHaveBeenCalledTimes(1));
    expect(global.fetch.mock.calls[0][0]).toBe('/api/content/status');
  } finally {global.fetch=originalFetch;}
});