import { MYKARBOOK_URL } from '../../config/brand';

const features = ['GST invoicing and billing', 'Accounts, expenses and reports', 'Employee attendance and payroll', 'Business-specific workflows'];

export default function MyKarBookReference() {
  return (
    <section id="mykarbook" aria-labelledby="mykarbook-heading" className="py-14 bg-gradient-to-r from-[#eff8ff] via-white to-[#effaf3]">
      <div className="container mx-auto px-5 sm:px-8">
        <div className="max-w-5xl mx-auto rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm grid md:grid-cols-[230px_1fr] items-center gap-8">
          <div className="flex justify-center">
            <img src="/mykarbook-logo.png" alt="myKarBook logo" width="230" height="230" loading="lazy" className="w-44 sm:w-56 h-auto object-contain" />
          </div>
          <div>
            <p className="font-semibold text-xs uppercase tracking-widest text-green-700 mb-2">From the myKarSahayak ecosystem</p>
            <h2 id="mykarbook-heading" className="text-3xl sm:text-4xl font-bold text-[#09254a] mb-3">Manage your business with myKarBook</h2>
            <p className="text-slate-600 mb-5">A separate business management platform for invoices, accounting, payments, employees and day-to-day financial records.</p>
            <ul className="grid sm:grid-cols-2 gap-2 text-sm text-slate-700 mb-6">
              {features.map(feature => <li key={feature} className="flex gap-2 items-start"><span aria-hidden="true" className="text-green-700 font-bold">✓</span>{feature}</li>)}
            </ul>
            <a href={MYKARBOOK_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#09254a] px-5 py-3 font-semibold text-white hover:bg-[#173d65]">Explore myKarBook <span aria-hidden="true">↗</span></a>
            <p className="text-xs text-slate-500 mt-3">Opens the separate myKarBook portal.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
