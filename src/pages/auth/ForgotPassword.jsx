import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft, Send } from 'lucide-react';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    setLoading(false);
    setSent(true);
  };

  return (
    <div className="min-h-screen bg-[#F5EFE6] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <span className="font-['Playfair_Display'] text-2xl font-bold text-[#1C1008]">LivingWith<span className="text-[#C9883A]">Luxe</span></span>
          </Link>
          <h1 className="font-['Playfair_Display'] text-3xl font-bold text-[#1C1008] mb-2">Forgot Password?</h1>
          <p className="font-['DM_Sans'] text-sm text-[#7A6652]">Enter your email and we'll send a reset link.</p>
        </div>

        <div className="bg-[#FDFAF6] rounded-2xl border border-[#EDE0CE] shadow-[var(--shadow-warm)] p-7">
          {sent ? (
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-[#4A7C59]/10 flex items-center justify-center mx-auto mb-4">
                <Send size={28} className="text-[#4A7C59]" />
              </div>
              <h3 className="font-['Playfair_Display'] text-xl font-semibold text-[#1C1008] mb-2">Check your inbox!</h3>
              <p className="font-['DM_Sans'] text-sm text-[#7A6652] mb-6">We've sent a password reset link to <strong>{email}</strong>. It expires in 30 minutes.</p>
              <Link to="/login" className="block w-full py-3.5 text-center btn-amber rounded-xl text-white font-['DM_Sans'] font-semibold">Back to Login</Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block font-['DM_Sans'] text-xs font-semibold text-[#7A6652] mb-1.5 uppercase tracking-wide">Email Address</label>
                <div className="relative">
                  <Mail size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7A6652]" />
                  <input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="you@email.com"
                    className="w-full pl-10 pr-4 py-3.5 border border-[#EDE0CE] rounded-xl bg-white font-['DM_Sans'] text-sm outline-none focus:border-[#C9883A] transition-colors" />
                </div>
              </div>
              <button type="submit" disabled={loading}
                className="w-full btn-amber py-4 rounded-xl text-white font-['DM_Sans'] font-semibold flex items-center justify-center gap-2">
                {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : 'Send Reset Link'}
              </button>
            </form>
          )}
          <Link to="/login" className="flex items-center justify-center gap-1.5 mt-5 font-['DM_Sans'] text-sm text-[#7A6652] hover:text-[#C9883A] transition-colors">
            <ArrowLeft size={14} /> Back to Login
          </Link>
        </div>
      </div>
    </div>
  );
}
