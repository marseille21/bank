 import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";

import {
  ShieldCheck,
  Lock,
  ArrowRight,
  Mail,
  EyeOff,
  Eye,
  AlertCircle,
  Loader2,
  CheckCircle2,
} from "lucide-react";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState(
    localStorage.getItem("rememberedEmail") || ""
  );

  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);


  const handleLogin = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    
    const validEmail = "rubyribeiro471@gmail.com";
    const validPassword = "ajoor2020";

    if (
      email.trim().toLowerCase() === validEmail &&
      password === validPassword
    ) {
      
      localStorage.setItem("cedibank_demo_authenticated", "true");

  
      localStorage.setItem(
        "cedibank_demo_expires_at",
        String(Date.now() + 10 * 60 * 1000)
      );

      localStorage.setItem("cedibank_demo_email", email.trim());


      if (remember) {
        localStorage.setItem("rememberedEmail", email.trim());
      } else {
        localStorage.removeItem("rememberedEmail");
      }

      navigate("/dashboard", { replace: true });
    } else {
      setError("Invalid email address or password.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 lg:grid lg:grid-cols-2">

    

      <section className="relative hidden min-h-screen overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-blue-900 px-12 py-10 text-white lg:flex lg:flex-col">

        <div className="relative z-10 flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500 shadow-lg">
            <ShieldCheck size={32} />
          </div>

          <div>
            <h2 className="text-2xl font-bold tracking-tight">
              Standard Chartered Bank
            </h2>

            <span className="text-xs font-semibold tracking-[0.25em] text-blue-300">
              DIGITAL BANKING
            </span>
          </div>
        </div>

        <div className="relative z-10 my-auto max-w-xl">

          <span className="inline-flex rounded-full border border-blue-400/30 bg-blue-400/10 px-4 py-2 text-xs font-bold tracking-widest text-blue-300">
            YOUR FINANCIAL PARTNER
          </span>

          <h1 className="mt-7 text-5xl font-bold leading-tight xl:text-6xl">
            Banking made
            <span className="block text-blue-400">
              Simpler.
            </span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-8 text-slate-300">
            Explore a modern digital banking interface
            with account management, payments and
            convenient financial tools.
          </p>

          <div className="mt-12 space-y-7">

            <div className="flex items-center gap-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-blue-300">
                <ShieldCheck size={24} />
              </div>

              <div>
                <h3 className="font-semibold">
                  Secure Banking
                </h3>

                <p className="mt-1 text-sm text-slate-400">
                  Account access
                </p>
              </div>
            </div>

            <div className="flex items-center gap-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-blue-300">
                <Lock size={24} />
              </div>

              <div>
                <h3 className="font-semibold">
                  Account Management
                </h3>

                <p className="mt-1 text-sm text-slate-400">
                  Explore account management tools
                </p>
              </div>
            </div>

            <div className="flex items-center gap-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-blue-300">
                <ArrowRight size={24} />
              </div>

              <div>
                <h3 className="font-semibold">
                  Digital Transactions
                </h3>

                <p className="mt-1 text-sm text-slate-400">
                  Explore transaction workflow
                </p>
              </div>
            </div>

          </div>
        </div>

        <div className="pointer-events-none absolute -bottom-32 -right-20 h-96 w-96 rounded-full border-[50px] border-blue-400/10" />

        <div className="pointer-events-none absolute bottom-16 right-20 h-48 w-48 rounded-full bg-blue-500/10 blur-3xl" />

        <div className="relative z-10 border-t border-white/10 pt-6 text-xs tracking-widest text-slate-400">
          © 2026 DIGITAL BANKING
        </div>

      </section>

      

      <section className="flex min-h-screen items-center justify-center px-6 py-12 sm:px-10 lg:px-12">

        <div className="w-full max-w-md">

          

          <div className="mb-12 flex items-center justify-center gap-4 lg:hidden">

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-700 text-white">
              <ShieldCheck size={28} />
            </div>

            <div>
              <h2 className="text-2xl font-bold text-slate-900">
                Standard Chartered Bank
              </h2>

              <span className="text-xs font-semibold tracking-widest text-blue-700">
                DIGITAL BANKING 
              </span>
            </div>

          </div>

        

          <div className="mb-9">

            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">
              <ShieldCheck size={30} />
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Welcome back
            </h1>

            <p className="mt-3 text-sm leading-6 text-slate-500">
              Sign in to access your banking dashboard.
            </p>

          </div>

        

          <form onSubmit={handleLogin} className="space-y-6">

            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Email address
              </label>

              <div className="relative">

                <Mail
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  required
                  className="h-14 w-full rounded-xl border border-slate-200 bg-white pl-12 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10"
                />

              </div>
            </div>

      

            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Password
              </label>

              <div className="relative">

                <Lock
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  required
                  className="h-14 w-full rounded-xl border border-slate-200 bg-white pl-12 pr-12 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-blue-700"
                >
                  {showPassword ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </button>

              </div>
            </div>

            

            <div className="flex items-center">

              <label className="flex cursor-pointer items-center gap-3 text-sm text-slate-600">

                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 accent-blue-700"
                />

                Remember my email

              </label>

            </div>

          

            {error && (
              <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">

                <AlertCircle size={20} className="mt-0.5 shrink-0" />

                <p>{error}</p>

              </div>
            )}


            <button
              type="submit"
              disabled={loading}
              className="flex h-14 w-full items-center justify-center gap-3 rounded-xl bg-blue-700 px-6 text-sm font-bold text-white shadow-lg shadow-blue-700/20 transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-70"
            >

              {loading ? (
                <>
                  <Loader2 size={20} className="animate-spin" />
                  Signing in...
                </>
              ) : (
                <>
                  Sign In
                  <ArrowRight size={20} />
                </>
              )}

            </button>

          </form>

          {/* SECURITY NOTICE */}

          <div className="mt-8 flex items-start gap-4 rounded-xl border border-emerald-100 bg-emerald-50 p-4">

            <CheckCircle2
              size={22}
              className="mt-0.5 shrink-0 text-emerald-600"
            />

            <div>
              <h3 className="text-sm font-bold text-slate-800">
                 Account Access
              </h3>

              
            </div>

          </div>

        </div>

      </section>

    </div>
  );
}

export default Login;