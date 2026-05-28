import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, ArrowRight } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirm: '', terms: false });
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const upd = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirm) { toast.error('Passwords do not match.'); return; }
    if (!form.terms) { toast.error('Please accept the Terms & Conditions.'); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    register(form);
    toast.success('Account created! Welcome to LivingWithLuxe 🎉');
    navigate('/account');
  };

  return (
    <div className="min-h-screen bg-[#F5EFE6] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <span className="font-['Playfair_Display'] text-2xl font-bold text-[#1C1008]">LivingWith<span className="text-[#C9883A]">Luxe</span></span>
          </Link>
          <h1 className="font-['Playfair_Display'] text-3xl font-bold text-[#1C1008] mb-2">Create Account</h1>
          <p className="font-['DM_Sans'] text-sm text-[#7A6652]">Join thousands of design enthusiasts.</p>
        </div>

        <div className="bg-[#FDFAF6] rounded-2xl border border-[#EDE0CE] shadow-[var(--shadow-warm)] p-7">
          <form onSubmit={handleSubmit} className="space-y-4">
            {[['name', 'Full Name', 'text', 'John Doe'], ['email', 'Email Address', 'email', 'you@email.com'], ['phone', 'Phone Number', 'tel', '+91 98765 43210']].map(([k, l, t, ph]) => (
              <div key={k}>
                <label className="block font-['DM_Sans'] text-xs font-semibold text-[#7A6652] mb-1.5 uppercase tracking-wide">{l}</label>
                <input type={t} required value={form[k]} onChange={e => upd(k, e.target.value)} placeholder={ph}
                  className="w-full px-4 py-3 border border-[#EDE0CE] rounded-xl bg-white font-['DM_Sans'] text-sm outline-none focus:border-[#C9883A] transition-colors" />
              </div>
            ))}
            {[['password', 'Password'], ['confirm', 'Confirm Password']].map(([k, l]) => (
              <div key={k}>
                <label className="block font-['DM_Sans'] text-xs font-semibold text-[#7A6652] mb-1.5 uppercase tracking-wide">{l}</label>
                <div className="relative">
                  <input type={showPwd ? 'text' : 'password'} required value={form[k]} onChange={e => upd(k, e.target.value)} placeholder="••••••••"
                    className="w-full px-4 py-3 border border-[#EDE0CE] rounded-xl bg-white font-['DM_Sans'] text-sm outline-none focus:border-[#C9883A] transition-colors pr-10" />
                  {k === 'password' && <button type="button" onClick={() => setShowPwd(!showPwd)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7A6652]">{showPwd ? <EyeOff size={15} /> : <Eye size={15} />}</button>}
                </div>
              </div>
            ))}
            <label className="flex items-start gap-2 cursor-pointer">
              <input type="checkbox" checked={form.terms} onChange={e => upd('terms', e.target.checked)} className="accent-[#C9883A] w-4 h-4 mt-0.5 flex-shrink-0" />
              <span className="font-['DM_Sans'] text-sm text-[#7A6652]">I agree to the <a href="#" className="text-[#C9883A] underline">Terms & Conditions</a> and <a href="#" className="text-[#C9883A] underline">Privacy Policy</a></span>
            </label>
            <button type="submit" disabled={loading}
              className="w-full btn-amber py-4 rounded-xl text-white font-['DM_Sans'] font-semibold flex items-center justify-center gap-2 mt-2">
              {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <><ArrowRight size={18} /> Create Account</>}
            </button>
          </form>
          <p className="text-center mt-5 font-['DM_Sans'] text-sm text-[#7A6652]">
            Already have an account? <Link to="/login" className="text-[#C9883A] font-semibold hover:underline">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
