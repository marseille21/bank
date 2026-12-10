import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  User,
  Bell,
  ShieldCheck,
  Lock,
  Eye,
  EyeOff,
  Save,
} from "lucide-react";

export default function Settings() {
  const navigate = useNavigate();

  const savedEmail =
    localStorage.getItem("cedibank_demo_email") || "demo@example.com";

  const [fullName, setFullName] = useState("Demo Customer");
  const [email, setEmail] = useState(savedEmail);
  const [phone, setPhone] = useState("");
  const [notifications, setNotifications] = useState(true);
  const [securityAlerts, setSecurityAlerts] = useState(true);
  const [showBalance, setShowBalance] = useState(true);
  const [message, setMessage] = useState("");

  function handleSave() {
    localStorage.setItem("cedibank_demo_email", email.trim());
    setMessage("Your demo settings have been saved.");
  }

  return (
    <div className="min-h-screen bg-[#f4f7fa] p-5 sm:p-8 lg:p-10">
      <div className="mx-auto max-w-5xl">
        <button
          onClick={() => navigate("/dashboard")}
          className="mb-6 flex items-center gap-2 text-sm font-semibold text-[#003b71]"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </button>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#003b71]">
            Settings
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Manage your account preferences.
          </p>
        </div>

        <div className="space-y-6">
        
          <section className="rounded-2xl bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[#003b71]">
                <User size={22} />
              </div>

              <div>
                <h2 className="font-bold text-[#003b71]">
                  Personal Information
                </h2>
                <p className="text-xs text-gray-500">
                  Update your profile information.
                </p>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Full Name
                </label>
                <input
                  value={fullName}
                  onChange={(event) => setFullName(event.target.value)}
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#009b78]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#009b78]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Phone Number
                </label>
                <input
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  placeholder="Enter phone number"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#009b78]"
                />
              </div>
            </div>
          </section>

        
          <section className="rounded-2xl bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-50 text-[#009b78]">
                <Bell size={22} />
              </div>

              <div>
                <h2 className="font-bold text-[#003b71]">
                  Notifications
                </h2>
                <p className="text-xs text-gray-500">
                  Control notification preferences.
                </p>
              </div>
            </div>

            <div className="space-y-5">
              <label className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-gray-700">
                    Account Notifications
                  </p>
                  <p className="mt-1 text-xs text-gray-400">
                    Receive account activity alerts.
                  </p>
                </div>

                <input
                  type="checkbox"
                  checked={notifications}
                  onChange={(event) =>
                    setNotifications(event.target.checked)
                  }
                  className="h-5 w-5 accent-[#009b78]"
                />
              </label>

              <label className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-gray-700">
                    Security Alerts
                  </p>
                  <p className="mt-1 text-xs text-gray-400">
                    Show security-related alerts.
                  </p>
                </div>

                <input
                  type="checkbox"
                  checked={securityAlerts}
                  onChange={(event) =>
                    setSecurityAlerts(event.target.checked)
                  }
                  className="h-5 w-5 accent-[#009b78]"
                />
              </label>
            </div>
          </section>

          {/* PRIVACY */}
          <section className="rounded-2xl bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                <ShieldCheck size={22} />
              </div>

              <div>
                <h2 className="font-bold text-[#003b71]">
                  Privacy & Security
                </h2>
                
              </div>
            </div>

            <label className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Eye size={20} className="text-gray-500" />
                <div>
                  <p className="text-sm font-semibold text-gray-700">
                    Show Account Balance
                  </p>
                   
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowBalance(!showBalance)}
                className="rounded-lg bg-gray-100 p-2 text-[#003b71]"
              >
                {showBalance ? <Eye size={19} /> : <EyeOff size={19} />}
              </button>
            </label>

            <div className="mt-5 flex items-start gap-3 rounded-xl bg-blue-50 p-4">
              <Lock size={19} className="mt-0.5 text-[#003b71]" />
              <p className="text-xs leading-5 text-gray-600">
                This provide production
                authentication, encryption, or banking security.
                Do not enter sensitive real account information.
              </p>
            </div>
          </section> 

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={handleSave}
              className="flex items-center justify-center gap-2 rounded-xl bg-[#009b78] px-6 py-3 font-semibold text-white hover:bg-[#008568]"
            >
              <Save size={18} />
              Save Settings
            </button>

            {message && (
              <p className="text-sm font-medium text-[#009b78]">
                {message}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}