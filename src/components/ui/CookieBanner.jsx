import { useState } from 'react';
import { Cookie, X } from 'lucide-react';

export default function CookieBanner() {
  const [dismissed, setDismissed] = useState(() => {
    return localStorage.getItem('lwl_cookies_accepted') === 'true';
  });

  const accept = () => {
    localStorage.setItem('lwl_cookies_accepted', 'true');
    setDismissed(true);
  };

  if (dismissed) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4">
      <div className="max-w-4xl mx-auto bg-[#1C1008] rounded-2xl p-4 md:p-5 flex flex-col md:flex-row items-start md:items-center gap-4 shadow-[0_-4px_30px_rgba(28,16,8,0.3)]">
        <Cookie size={20} className="text-[#C9883A] flex-shrink-0 mt-0.5" />
        <p className="flex-1 font-['DM_Sans'] text-sm text-[#EDE0CE] leading-relaxed">
          We use cookies to enhance your browsing experience and show you personalised furniture recommendations.
          <a href="#" className="text-[#C9883A] underline ml-1 hover:text-[#E8A04A] transition-colors">Learn more</a>
        </p>
        <div className="flex items-center gap-3 flex-shrink-0">
          <button onClick={accept}
            className="px-5 py-2 btn-amber text-white font-['DM_Sans'] text-sm font-medium rounded-xl">
            Accept All
          </button>
          <button onClick={accept}
            className="px-4 py-2 border border-[#7A6652] text-[#EDE0CE] font-['DM_Sans'] text-sm rounded-xl hover:border-[#C9883A] hover:text-[#C9883A] transition-all">
            Decline
          </button>
          <button onClick={accept} className="text-[#7A6652] hover:text-[#EDE0CE] transition-colors">
            <X size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
