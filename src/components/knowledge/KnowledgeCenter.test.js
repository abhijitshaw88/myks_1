import {render,screen,fireEvent} from '@testing-library/react';
import {MemoryRouter} from 'react-router-dom';
import KnowledgeCenter from './KnowledgeCenter';
import {guides} from './knowledgeData';

test('reference catalogue has unique topic ids, consistent rows and official HTTPS references',()=>{
  expect(guides).toHaveLength(10);
  expect(new Set(guides.map(g=>g.id)).size).toBe(10);
  expect(guides.reduce((sum,g)=>sum+g.rows.length,0)).toBe(107);
  expect(guides.find(g=>g.id==='itr').rows).toHaveLength(7);
  guides.forEach(g=>{
    g.rows.forEach(row=>expect(row).toHaveLength(g.columns.length));
    g.sources.forEach(([,url])=>expect(url).toMatch(/^https:\/\//));
  });
});
test('linked TDS guide opens, filters and switches to GST dates',()=>{
  render(<MemoryRouter initialEntries={['/resources?guide=tds']} future={{v7_startTransition:true,v7_relativeSplatPath:true}}><KnowledgeCenter/></MemoryRouter>);
  expect(screen.getByRole('heading',{name:'Common TDS rates and section mapping'})).toBeInTheDocument();
  expect(screen.getByText('194C')).toBeInTheDocument();
  fireEvent.change(screen.getByLabelText('Search this guide'),{target:{value:'194T'}});
  expect(screen.getByText('Firm payments to partners')).toBeInTheDocument();
  expect(screen.queryByText('194C')).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole('button',{name:/GST Forms & Dates/}));
  expect(screen.getByRole('heading',{name:'GST returns and common due dates'})).toBeInTheDocument();
  expect(screen.getByText('GSTR-2A / 2B')).toBeInTheDocument();
  expect(screen.getByLabelText('Search this guide')).toHaveValue('');
});
test('TCS guide distinguishes statutory dates under both Acts and current property TDS schedules',()=>{
 const guide=guides.find(g=>g.id==='tdsforms');
 const tcs=guide.rows.find(row=>row[2]==='143');
 expect(tcs[3]).toContain('TY 2026-27 (Form 143): 31 July, 31 October, 31 January, 31 May');
 expect(tcs[3]).toContain('Earlier Form 27EQ: 15 July, 15 October, 15 January, 15 May');
 expect(guide.rows.find(row=>row[1]==='26QB')[2]).toContain('Schedule E from 1 October 2026');
});