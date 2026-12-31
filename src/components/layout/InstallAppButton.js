import { useEffect, useState } from 'react';

function inStandaloneMode() {
  return Boolean(window.matchMedia?.('(display-mode: standalone)').matches || navigator.standalone);
}

export default function InstallAppButton() {
  const [prompt, setPrompt] = useState(null);
  const [installed, setInstalled] = useState(inStandaloneMode);
  const [showHelp, setShowHelp] = useState(false);

  useEffect(() => {
    function onPrompt(event) {
      event.preventDefault();
      setPrompt(event);
    }
    function onInstalled() {
      setInstalled(true);
      setPrompt(null);
      setShowHelp(false);
    }
    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  async function install() {
    if (!prompt) {
      setShowHelp(open => !open);
      return;
    }
    const event = prompt;
    setPrompt(null);
    try {
      const promptResult = await event.prompt();
      const response = promptResult || await event.userChoice;
      if (response?.outcome === 'accepted') {
        setInstalled(true);
        setShowHelp(false);
      } else {
        setShowHelp(true);
      }
    } catch {
      setShowHelp(true);
    }
  }

  if (installed) return null;
  return (
    <div className="relative shrink-0">
      <button type="button" onClick={install} aria-expanded={showHelp} aria-controls="install-app-help"
        className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#09254a] px-3 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-[#173d65] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 whitespace-nowrap">
        <svg aria-hidden="true" className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4" /></svg>
        Install App
      </button>
      {showHelp && (
        <section id="install-app-help" aria-label="Install myKarSahayak" className="absolute right-0 top-full mt-3 z-[60] w-64 max-w-[calc(100vw-2rem)] rounded-xl border border-slate-200 bg-white p-4 text-slate-800 shadow-xl text-sm">
          <p className="font-bold mb-2">Install myKarSahayak</p>
          <p className="mb-2">Chrome or Edge: open the browser menu and choose Install app or Add to Home screen.</p>
          <p className="mb-2">iPhone or iPad: in Safari, tap Share, then Add to Home Screen.</p>
          <p className="text-slate-500 text-xs">This installs the website as a web app. Internet access is needed for online services.</p>
          <button type="button" onClick={() => setShowHelp(false)} className="mt-3 font-semibold text-blue-700 hover:underline">Close</button>
        </section>
      )}
    </div>
  );
}
