import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, ArrowRight } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    const result = login(email, password);
    setLoading(false);
    if (result.success) {
      toast.success(`Welcome back! 👋`);
      navigate(result.role === 'admin' ? '/admin' : '/account');
    } else {
      toast.error(result.error);
    }
  };

  const fillDemo = (type) => {
    if (type === 'admin') { setEmail('admin@luxe.com'); setPassword('LuxeAdmin$2026!'); }
    else { setEmail('priya@mail.com'); setPassword('demo123'); }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Panel */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden wood-grain-bg">
        <img src="https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?w=1200&q=80"
          alt="Luxury room" className="absolute inset-0 w-full h-full object-cover opacity-50 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-br from-[#1C1008]/80 to-[#3B1F0A]/60" />
        <div className="relative z-10 flex flex-col justify-between p-12 w-full">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-[#C9883A]/20 flex items-center justify-center">
              <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-[#C9883A]" stroke="currentColor" strokeWidth="1.5"><path d="M3 17V10a2 2 0 012-2h14a2 2 0 012 2v7" strokeLinecap="round"/><path d="M1 17h22" strokeLinecap="round"/><path d="M3 17v2m18-2v2" strokeLinecap="round"/></svg>
            </div>
            <span className="font-['Playfair_Display'] text-xl font-bold text-[#FDFAF6]">LivingWith<span className="text-[#C9883A]">Luxe</span></span>
          </Link>
          <div>
            <blockquote className="font-['Cormorant_Garamond'] text-3xl text-[#FDFAF6] italic leading-relaxed mb-4">
              "Great design is about creating places where people can live fully and beautifully."
            </blockquote>
            <p className="font-['Josefin_Sans'] text-xs tracking-widest uppercase text-[#C9883A]">— The LivingWithLuxe Philosophy</p>
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <div className="flex-1 flex items-center justify-center px-6 py-12 bg-[#F5EFE6]">
        <div className="w-full max-w-md">
          <div className="mb-8">
            <Link to="/" className="lg:hidden flex items-center gap-2 mb-6">
              <span className="font-['Playfair_Display'] text-xl font-bold text-[#1C1008]">LivingWith<span className="text-[#C9883A]">Luxe</span></span>
            </Link>
            <h1 className="font-['Playfair_Display'] text-3xl font-bold text-[#1C1008] mb-2">Welcome back</h1>
            <p className="font-['DM_Sans'] text-sm text-[#7A6652]">Sign in to your account to continue.</p>
          </div>

          {/* Quick login hints */}
          <div className="flex gap-2 mb-6">
            <button onClick={() => fillDemo('customer')} className="flex-1 py-2 text-xs font-['DM_Sans'] border border-[#EDE0CE] rounded-lg text-[#7A6652] hover:border-[#C9883A] hover:text-[#C9883A] transition-all">Demo Customer</button>
            <button onClick={() => fillDemo('admin')} className="flex-1 py-2 text-xs font-['DM_Sans'] border border-[#EDE0CE] rounded-lg text-[#7A6652] hover:border-[#C9883A] hover:text-[#C9883A] transition-all">Demo Admin</button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block font-['DM_Sans'] text-xs font-semibold text-[#7A6652] mb-1.5 uppercase tracking-wide">Email Address</label>
              <input type="email" required value={email} onChange={e => setEmail(e.target.value)}
                className="w-full px-4 py-3.5 border border-[#EDE0CE] rounded-xl bg-white font-['DM_Sans'] text-sm outline-none focus:border-[#C9883A] transition-colors shadow-sm" />
            </div>
            <div>
              <label className="block font-['DM_Sans'] text-xs font-semibold text-[#7A6652] mb-1.5 uppercase tracking-wide">Password</label>
              <div className="relative">
                <input type={showPwd ? 'text' : 'password'} required value={password} onChange={e => setPassword(e.target.value)}
                  className="w-full px-4 py-3.5 border border-[#EDE0CE] rounded-xl bg-white font-['DM_Sans'] text-sm outline-none focus:border-[#C9883A] transition-colors shadow-sm pr-12" />
                <button type="button" onClick={() => setShowPwd(!showPwd)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#7A6652] hover:text-[#3B1F0A] transition-colors">
                  {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)} className="accent-[#C9883A] w-4 h-4" />
                <span className="font-['DM_Sans'] text-sm text-[#7A6652]">Remember me</span>
              </label>
              <Link to="/forgot-password" className="font-['DM_Sans'] text-sm text-[#C9883A] hover:text-[#3B1F0A] transition-colors">Forgot password?</Link>
            </div>
            <button type="submit" disabled={loading}
              className="w-full btn-amber py-4 rounded-xl text-white font-['DM_Sans'] font-semibold flex items-center justify-center gap-2">
              {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <><ArrowRight size={18} /> Sign In</>}
            </button>
          </form>

          <div className="my-6 flex items-center gap-3">
            <div className="flex-1 border-t border-[#EDE0CE]" />
            <span className="font-['DM_Sans'] text-xs text-[#7A6652]">or</span>
            <div className="flex-1 border-t border-[#EDE0CE]" />
          </div>

          <button className="w-full flex items-center justify-center gap-3 py-3.5 border border-[#EDE0CE] rounded-xl bg-white font-['DM_Sans'] text-sm text-[#3B1F0A] hover:border-[#C9883A] hover:shadow-sm transition-all">
            <svg className="w-5 h-5" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
            Continue with Google
          </button>

          <p className="text-center mt-6 font-['DM_Sans'] text-sm text-[#7A6652]">
            Don't have an account? <Link to="/register" className="text-[#C9883A] font-semibold hover:underline">Create one</Link>
          </p>
          <p className="text-center mt-2">
            <Link to="/admin" className="font-['DM_Sans'] text-xs text-[#7A6652] hover:text-[#C9883A] transition-colors">Admin? Login here →</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
