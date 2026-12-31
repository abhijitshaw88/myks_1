import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import ContentAdmin from './ContentAdmin';

const valid = { paired: true, authenticated: true, enrollmentAvailable: false, retryAfterSeconds: 0 };
const json = (value, ok = true) => ({ ok, headers: { get: () => 'application/json; charset=utf-8' }, json: async () => value });
const html = () => ({ ok: true, headers: { get: () => 'text/html; charset=utf-8' }, json: jest.fn() });
const unavailable = /The content service is unavailable/;
const mount = () => render(<MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}><ContentAdmin /></MemoryRouter>);
let originalFetch;
beforeEach(() => { originalFetch = global.fetch; global.fetch = jest.fn(); });
afterEach(() => { global.fetch = originalFetch; });

test('production SPA fallback HTML is unavailable, not an authenticated session', async () => {
 const response = html();
 global.fetch.mockResolvedValueOnce(response);
 mount();
 expect(await screen.findByText(unavailable)).toBeInTheDocument();
 expect(screen.queryByRole('heading', { name: 'Create content' })).not.toBeInTheDocument();
 expect(global.fetch).toHaveBeenCalledTimes(1);
 expect(response.json).not.toHaveBeenCalled();
 expect(global.fetch).toHaveBeenCalledWith('/api/content/status', expect.objectContaining({cache:'no-store'}));
});

test.each([
 null, [],
 { ...valid, authenticated: 'false' },
 { ...valid, authenticated: 1 },
 { ...valid, paired: false },
 { ...valid, paired: 'true' },
 { ...valid, retryAfterSeconds: -1 },
 { ...valid, enrollmentAvailable: 'false' },
])('invalid session response %j cannot fetch private queue', async (value) => {
 global.fetch.mockResolvedValueOnce(json(value));
 mount();
 expect(await screen.findByText(unavailable)).toBeInTheDocument();
 expect(screen.queryByRole('heading', { name: 'Create content' })).not.toBeInTheDocument();
 expect(global.fetch).toHaveBeenCalledTimes(1);
});

test('JSON media type with parse failure cannot authenticate', async () => {
 global.fetch.mockResolvedValueOnce({ok:true,headers:{get:()=> 'application/json'},json:async()=>{throw new SyntaxError('bad document');}});
 mount();
 expect(await screen.findByText(unavailable)).toBeInTheDocument();
 expect(global.fetch).toHaveBeenCalledTimes(1);
});

test('a valid authenticated session with an invalid queue cannot show admin controls', async () => {
 global.fetch.mockResolvedValueOnce(json(valid)).mockResolvedValueOnce(json({ items: null }));
 mount();
 expect(await screen.findByText(unavailable)).toBeInTheDocument();
 expect(screen.queryByRole('heading', { name: 'Create content' })).not.toBeInTheDocument();
 expect(global.fetch).toHaveBeenCalledTimes(2);
});

test('failed session refresh clears already visible queue and admin controls', async () => {
 const item = {id:'sample',kind:'news',category:'General',title:'Fictional private draft',body:'Test',start:'2026-01-01T00:00:00Z',end:null,published:true};
 global.fetch.mockResolvedValueOnce(json(valid)).mockResolvedValueOnce(json({ items: [item] }))
  .mockResolvedValueOnce(json({ item: {...item,published:false} })).mockResolvedValueOnce(html());
 mount();
 expect(await screen.findByText(item.title)).toBeInTheDocument();
 fireEvent.click(screen.getByRole('button',{name:'Unpublish'}));
 expect(await screen.findByText(unavailable)).toBeInTheDocument();
 expect(screen.queryByText(item.title)).not.toBeInTheDocument();
 expect(screen.queryByRole('heading',{name:'Create content'})).not.toBeInTheDocument();
 expect(screen.queryByRole('button',{name:'Sign out'})).not.toBeInTheDocument();
 await waitFor(()=>expect(global.fetch).toHaveBeenCalledTimes(4));
});

test('unauthenticated valid status can reach existing local owner pairing but never fetch the admin queue', async () => {
 global.fetch.mockResolvedValueOnce(json({...valid, authenticated:false, paired:false, enrollmentAvailable:true}));
 mount();
 expect(await screen.findByRole('heading',{name:'Verify identity'})).toBeInTheDocument();
 expect(screen.getByLabelText(/One-time device pairing code/)).toBeInTheDocument();
 expect(global.fetch).toHaveBeenCalledTimes(1);
});
