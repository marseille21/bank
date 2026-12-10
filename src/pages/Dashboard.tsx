  import { useState, useEffect, type ChangeEvent } from "react";
import { useNavigate, useLocation } from "react-router-dom";

import {
  LayoutDashboard,
  Wallet,
  ArrowLeftRight,
  CreditCard,
  ReceiptText,
  Settings,
  Headphones,
  Bell,
  Search,
  Menu,
  X,
  Plus,
  Eye,
  EyeOff,
  ArrowUpRight,
  ArrowDownLeft,
  ChevronRight,
  ShieldCheck,
  LogOut,
  Landmark,
  CircleAlert,
  CheckCircle2,
  FileCheck,
  Mail,
  UserRound,
  Camera,
  Save,
  Phone,
  Pencil,
  CalendarDays,
  Clock,
} from "lucide-react";

import defaultProfileImage from "../assets/WhatsApp Image 2026-12-07 at 04.53.33.jpeg";

type Transaction = {
  id: number;
  name: string;
  description: string;
  date: string;
  amount: number;
  type: "credit" | "debit";
  status: "Completed" | "Pending" | "Failed";
};

const navigation = [
  { label: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
  { label: "My Profile", icon: UserRound, path: "/profile" },
  { label: "My Accounts", icon: Wallet, path: "/accounts" },
  { label: "Transfers", icon: ArrowLeftRight, path: "/transfers" },
  { label: "Cards", icon: CreditCard, path: "/cards" },
  { label: "Payments", icon: ReceiptText, path: "/payments" },
  { label: "Settings", icon: Settings, path: "/settings" },
  { label: "Support", icon: Headphones, path: "/support" },
];

const initialTransactions: Transaction[] = [
  {
    id: 1,
    name: "Salary Payment",
    description: "Monthly salary",
    date: "Dec 08, 2026",
    amount: 18500,
    type: "credit",
    status: "Completed",
  },
  {
    id: 2,
    name: "Online Purchase",
    description: "Shopping payment",
    date: "Dec 07, 2026",
    amount: 1250,
    type: "debit",
    status: "Completed",
  },
  {
    id: 3,
    name: "Account Transfer",
    description: "Personal transfer",
    date: "Dec 06, 2026",
    amount: 2500,
    type: "debit",
    status: "Completed",
  },
  {
    id: 4,
    name: "Cash Deposit",
    description: "Branch deposit",
    date: "Dec 05, 2026",
    amount: 8000,
    type: "credit",
    status: "Completed",
  },
];

const pageDescriptions: Record<string, { title: string; description: string }> = {
  "/accounts": {
    title: "My Accounts",
    description: "View your current and savings accounts.",
  },
  "/transfers": {
    title: "Transfers",
    description: "Explore the transfer interface .",
  },
  "/cards": {
    title: "Cards",
    description: "View your sample card information.",
  },
  "/payments": {
    title: "Payments",
    description: "Explore payment options .",
  },
  "/settings": {
    title: "Settings",
    description: "Manage your account preferences.",
  },
  "/support": {
    title: "Customer Support",
    description: "Get assistance .",
  },
};

export default function Dashboard() {
  const navigate = useNavigate();
  const location = useLocation();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showBalance, setShowBalance] = useState(true);
  const [depositRestrictionOpen, setDepositRestrictionOpen] = useState(false);
  const [notice, setNotice] = useState("");

  const [currentDateTime, setCurrentDateTime] = useState(new Date());

  const [profileName, setProfileName] = useState(
    localStorage.getItem("banking_demo_name") || "Ruby Ribeiro"
  );

  const [profileEmail, setProfileEmail] = useState(
    localStorage.getItem("cedibank_demo_email") || ""
  );

  const [profilePhone, setProfilePhone] = useState(
    localStorage.getItem("banking_demo_phone") || ""
  );

  const [profileImage, setProfileImage] = useState(
    localStorage.getItem("banking_demo_profile_image") || defaultProfileImage
  );

  const [editingProfile, setEditingProfile] = useState(false);
  const [profileMessage, setProfileMessage] = useState("");

  const [transactions] = useState<Transaction[]>(initialTransactions);

  const balance = 1230000;
  const savingsBalance = 3500000;
  const totalBalance = balance + savingsBalance;

  const activeSection =
    navigation.find((item) => item.path === location.pathname)?.path ||
    "/dashboard";

  const isProfile = activeSection === "/profile";
  const isDashboard = activeSection === "/dashboard";
  const currentPage = pageDescriptions[activeSection];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrentDateTime(new Date());
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    setSidebarOpen(false);
    setNotice("");
    setProfileMessage("");
    setEditingProfile(false);
  }, [location.pathname]);

  const formattedDate = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Accra",
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(currentDateTime);

  const formattedTime = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Accra",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  }).format(currentDateTime);

  function formatCurrency(amount: number) {
    return new Intl.NumberFormat("en-GH", {
      style: "currency",
      currency: "GHS",
      minimumFractionDigits: 2,
    }).format(amount);
  }

  function handleNavigation(path: string) {
    setSidebarOpen(false);
    setNotice("");
    setProfileMessage("");
    navigate(path);
  }

  function handleAddMoney() {
    setDepositRestrictionOpen(true);
  }

  function handleLogout() {
    localStorage.removeItem("cedibank_demo_authenticated");
    localStorage.removeItem("cedibank_demo_email");
    localStorage.removeItem("cedibank_demo_expires_at");
    navigate("/", { replace: true });
  }

  function handleProfileImage(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setProfileMessage("Please select a valid image.");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setProfileMessage("Image must be smaller than 2MB.");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result === "string") {
        try {
          localStorage.setItem("banking_demo_profile_image", reader.result);
          setProfileImage(reader.result);
          setProfileMessage("Profile photo updated successfully.");
        } catch {
          setProfileMessage("Unable to save image. Please choose a smaller photo.");
        }
      }
    };

    reader.onerror = () => {
      setProfileMessage("Unable to upload this image.");
    };

    reader.readAsDataURL(file);
  }

  function handleSaveProfile() {
    if (!profileName.trim() || !profileEmail.trim()) {
      setProfileMessage("Name and email address are required.");
      return;
    }

    localStorage.setItem("banking_demo_name", profileName.trim());
    localStorage.setItem("cedibank_demo_email", profileEmail.trim());
    localStorage.setItem("banking_demo_phone", profilePhone.trim());
    localStorage.setItem("banking_demo_profile_image", profileImage);

    setEditingProfile(false);
    setProfileMessage("Your profile has been saved successfully.");
  }

  function renderAccountCards() {
    return (
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-50 p-3 text-[#073b78]">
              <Landmark size={23} />
            </div>
            <div>
              <h3 className="font-bold text-slate-800">Current Account</h3>
              
            </div>
          </div>
          <p className="mt-6 text-sm text-slate-500">Balance</p>
          <p className="mt-2 text-2xl font-bold text-slate-800">
            {showBalance ? formatCurrency(balance) : "••••••••"}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-green-50 p-3 text-green-700">
              <Wallet size={23} />
            </div>
            <div>
              <h3 className="font-bold text-slate-800">Savings Account</h3>
              
            </div>
          </div>
          <p className="mt-6 text-sm text-slate-500">Balance</p>
          <p className="mt-2 text-2xl font-bold text-slate-800">
            {showBalance ? formatCurrency(savingsBalance) : "••••••••"}
          </p>
        </div>
      </div>
    );
  }

  function renderTransactions() {
    return (
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 p-5">
          <h3 className="font-bold text-slate-800">Recent Transactions</h3>
          <p className="mt-1 text-xs text-slate-500">Transaction history</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] text-left">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-6 py-4">Transaction</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {transactions.map((transaction) => (
                <tr key={transaction.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4">
                    <p className="text-sm font-semibold text-slate-800">{transaction.name}</p>
                    <p className="text-xs text-slate-500">{transaction.description}</p>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500">{transaction.date}</td>
                  <td className="px-6 py-4">
                    <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                      {transaction.status}
                    </span>
                  </td>
                  <td className={`px-6 py-4 text-right text-sm font-bold ${
                    transaction.type === "credit" ? "text-green-600" : "text-red-500"
                  }`}>
                    {transaction.type === "credit" ? "+" : "-"}
                    {formatCurrency(transaction.amount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    );
  }

  function renderOtherPage() {
    if (activeSection === "/accounts") {
      return (
        <div className="space-y-6">
          {renderAccountCards()}
          
        </div>
      );
    }

    if (activeSection === "/transfers") {
      return (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-xl bg-blue-50 p-3 text-[#073b78]">
              <ArrowLeftRight size={24} />
            </div>
            <div>
              <h3 className="font-bold text-slate-800">Transfer Centre</h3>
              
            </div>
          </div>
          
          <button
            onClick={() => setNotice("Transfers are disabled in this frontend demonstration.")}
            className="mt-5 rounded-xl bg-[#073b78] px-5 py-3 text-sm font-semibold text-white"
          >
            View Transfer Restriction
          </button>
        </div>
      );
    }

    if (activeSection === "/cards") {
      return (
        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl bg-gradient-to-br from-[#073b78] to-[#1684c7] p-6 text-white shadow-lg">
            <div className="flex justify-between">
              <Landmark size={28} />
              <span className="text-xs">CARD</span>
            </div>
            <p className="mt-12 text-lg tracking-[0.25em]">•••• •••• •••• 4821</p>
            <div className="mt-6 flex justify-between text-sm">
              <span>Cardholder</span>
          
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="font-bold text-slate-800">Card Information</h3>
            <p className="mt-3 text-sm leading-6 text-slate-500">
              This is a visual card. It is used for purchases or withdrawals.
            </p>
          </div>
        </div>
      );
    }

    if (activeSection === "/payments") {
      return (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <ReceiptText size={25} className="text-[#073b78]" />
            <h3 className="font-bold text-slate-800">Payment Centre</h3>
          </div>
        
          <button
            onClick={() => setNotice("Payment processing is disabled in this frontend demonstration.")}
            className="mt-5 rounded-xl bg-[#073b78] px-5 py-3 text-sm font-semibold text-white"
          >
            View Information
          </button>
        </div>
      );
    }

    if (activeSection === "/settings") {
      return (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="font-bold text-slate-800">Account Preferences</h3>
          <div className="mt-5 divide-y divide-slate-100">
            <div className="flex items-center justify-between gap-3 py-4">
              <div>
                <p className="font-semibold text-slate-700">Security</p>
                
              </div>
              <ShieldCheck className="text-green-600" />
            </div>
            <div className="flex items-center justify-between gap-3 py-4">
              <div>
                <p className="font-semibold text-slate-700">Profile settings</p>
              
              </div>
              <button onClick={() => handleNavigation("/profile")} className="text-sm font-semibold text-[#073b78]">
                Open Profile
              </button>
            </div>
          </div>
        </div>
      );
    }

    if (activeSection === "/support") {
      return (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <Headphones size={26} className="text-[#073b78]" />
            <h3 className="font-bold text-slate-800">Support Centre</h3>
          </div>
          <p className="mt-4 text-sm leading-6 text-slate-500">
            For assistance , contact the  support team email.
          </p>
          <a
            href="mailto:consultantchamber1@outlook.com?subject=Banking%20Demo%20Support"
            className="mt-5 inline-flex items-center gap-2 break-all rounded-xl bg-[#073b78] px-5 py-3 text-sm font-semibold text-white"
          >
            <Mail size={17} />
            Contact  Support
          </a>
        </div>
      );
    }

    return null;
  }

  return (
    <div className="min-h-screen bg-slate-100 lg:grid lg:grid-cols-[18rem_minmax(0,1fr)]">

      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex h-screen w-72 shrink-0 flex-col overflow-hidden bg-[#073b78] text-white shadow-xl transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } lg:sticky lg:top-0 lg:h-screen lg:w-full lg:translate-x-0 lg:self-start`}
      >
        <div className="flex h-20 shrink-0 items-center justify-between border-b border-white/10 px-6">
          <div>
            <h1 className="text-xl font-bold tracking-wide">Standard Chartered Bank</h1>
            
          </div>
          <button
            className="rounded-lg p-2 hover:bg-white/10 lg:hidden"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            <X size={23} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-7">
          <p className="mb-6 px-3 text-xs font-bold uppercase tracking-[0.18em] text-blue-200">
            Main Menu
          </p>

          <nav className="flex flex-col gap-4">
            {navigation.map((item) => {
              const Icon = item.icon;
              const active = activeSection === item.path;

              return (
                <button
                  key={item.label}
                  onClick={() => handleNavigation(item.path)}
                  className={`group flex min-h-[54px] w-full items-center gap-4 rounded-xl px-4 py-4 text-left text-sm font-semibold transition-all duration-200 ${
                    active
                      ? "translate-x-1 bg-white text-[#073b78] shadow-lg"
                      : "text-blue-100 hover:translate-x-1 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <Icon size={21} className="shrink-0" />
                  <span>{item.label}</span>
                  {active && <span className="ml-auto h-2 w-2 rounded-full bg-[#073b78]" />}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="shrink-0 space-y-6 border-t border-white/10 px-5 py-6">
          <div className="rounded-xl border border-white/15 bg-white/10 p-4">
            <div className="mb-3 flex items-center gap-3">
              <div className="rounded-lg bg-white/10 p-2">
                <ShieldCheck size={20} />
              </div>
              <span className="text-sm font-bold">Security Centre</span>
            </div>
            <p className="text-xs leading-6 text-blue-100">
              Keep your account details secure. Never share your password or verification codes.
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="flex min-h-[54px] w-full items-center gap-4 rounded-xl border border-red-300/20 px-4 py-4 text-sm font-semibold text-blue-100 transition hover:bg-red-500/20 hover:text-white"
          >
            <LogOut size={20} />
            Sign Out
          </button>

          
        </div>
      </aside>

      
      <div className="min-h-screen min-w-0 w-full lg:pl-2">

        <header className="sticky top-0 z-30 flex min-h-20 w-full items-center justify-between gap-4 border-b border-slate-200 bg-white px-4 shadow-sm sm:px-7 lg:px-9">
          <div className="flex min-w-0 items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
              aria-label="Open sidebar"
            >
              <Menu size={24} />
            </button>
            <div className="min-w-0">
              <h2 className="truncate text-lg font-bold text-slate-800 sm:text-xl">
                {isProfile ? "My Profile" : currentPage?.title || "My Dashboard"}
              </h2>
              <p className="hidden text-xs text-slate-500 sm:block">
                Welcome back, {profileName}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-3 sm:gap-5">
            <div className="hidden items-center rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 md:flex">
              <Search size={17} className="text-slate-400" />
              <input
                type="text"
                placeholder="Search..."
                className="w-32 bg-transparent pl-2 text-sm outline-none lg:w-44"
              />
            </div>
            <button
              onClick={() => setNotice("You are all caught up. No new notifications.")}
              className="relative rounded-full p-2.5 text-slate-500 transition hover:bg-slate-100"
              aria-label="Notifications"
            >
              <Bell size={21} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
            </button>
            <button
              onClick={() => handleNavigation("/profile")}
              className="flex items-center gap-2.5 rounded-xl p-1.5 transition hover:bg-slate-50"
              title="Open profile"
            >
              <img
                src={profileImage}
                alt="Profile"
                className="h-10 w-10 rounded-full border-2 border-[#0b4a8b] object-cover"
              />
              <span className="hidden max-w-32 truncate text-sm font-semibold text-slate-700 lg:block">
                {profileName}
              </span>
            </button>
          </div>
        </header>

        <main className="min-w-0 space-y-7 p-4 sm:p-6 lg:p-8">

          {notice && (
            <div className="flex items-center justify-between gap-3 rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm text-blue-800">
              <div className="flex items-center gap-2">
                <CircleAlert size={18} className="shrink-0" />
                {notice}
              </div>
              <button onClick={() => setNotice("")} aria-label="Close notification">
                <X size={18} />
              </button>
            </div>
          )}

          {isProfile ? (
            <section className="space-y-7">
              <div>
                <h2 className="text-2xl font-bold text-slate-800">My Profile</h2>
                <p className="mt-1 text-sm text-slate-500">
                  RUBY!
                </p>
              </div>

              <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
                <div className="h-36 bg-gradient-to-r from-[#073b78] to-[#1684c7]" />
                <div className="px-6 pb-7">
                  <div className="-mt-16 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                    <div className="relative">
                      <img
                        src={profileImage}
                        alt="Account profile"
                        className="h-32 w-32 rounded-full border-4 border-white bg-white object-cover shadow-md"
                      />
                      <label
                        htmlFor="profile-image"
                        className="absolute bottom-2 right-1 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#073b78] text-white shadow-lg hover:bg-blue-800"
                      >
                        <Camera size={17} />
                      </label>
                      <input
                        id="profile-image"
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handleProfileImage}
                      />
                    </div>
                    <div className="flex flex-wrap gap-3">
                      <button
                        onClick={() => {
                          setEditingProfile(!editingProfile);
                          setProfileMessage("");
                        }}
                        className="flex items-center gap-2 rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                      >
                        <Pencil size={16} />
                        {editingProfile ? "Cancel Editing" : "Edit Profile"}
                      </button>
                      <button
                        onClick={() => handleNavigation("/dashboard")}
                        className="rounded-xl bg-[#073b78] px-5 py-3 text-sm font-semibold text-white hover:bg-blue-900"
                      >
                        Back to Dashboard
                      </button>
                    </div>
                  </div>

                  <div className="mt-5">
                    <h3 className="text-xl font-bold text-slate-800">{profileName}</h3>
                    <p className="mt-1 text-sm text-slate-500">{profileEmail}</p>
                    <span className="mt-3 inline-flex items-center gap-2 rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                      <CheckCircle2 size={14} />
                       Account
                    </span>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-white p-6 shadow-sm">
                <h3 className="mb-6 text-lg font-bold text-slate-800">
                  Personal Information
                </h3>
                <div className="grid gap-5 md:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-600">Full Name</label>
                    <input
                      value={profileName}
                      disabled={!editingProfile}
                      onChange={(e) => setProfileName(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-blue-500 disabled:opacity-80"
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-600">Email Address</label>
                    <div className="relative">
                      <Mail size={17} className="absolute left-4 top-3.5 text-slate-400" />
                      <input
                        type="email"
                        value={profileEmail}
                        disabled={!editingProfile}
                        onChange={(e) => setProfileEmail(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm outline-none focus:border-blue-500 disabled:opacity-80"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-600">Phone Number</label>
                    <div className="relative">
                      <Phone size={17} className="absolute left-4 top-3.5 text-slate-400" />
                      <input
                        type="tel"
                        value={profilePhone}
                        disabled={!editingProfile}
                        onChange={(e) => setProfilePhone(e.target.value)}
                        placeholder="Enter your phone number"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm outline-none focus:border-blue-500 disabled:opacity-80"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-600">Account Type</label>
                    <input
                      value="Personal Banking Demo"
                      disabled
                      className="w-full rounded-xl border border-slate-200 bg-slate-100 px-4 py-3 text-sm text-slate-500"
                    />
                  </div>
                </div>

                {profileMessage && (
                  <div className="mt-5 flex items-center gap-2 rounded-xl border border-blue-100 bg-blue-50 p-3 text-sm text-blue-800">
                    <CheckCircle2 size={17} />
                    {profileMessage}
                  </div>
                )}

                {editingProfile && (
                  <div className="mt-6 flex justify-end">
                    <button
                      onClick={handleSaveProfile}
                      className="flex items-center gap-2 rounded-xl bg-[#073b78] px-6 py-3 text-sm font-semibold text-white shadow-md hover:bg-blue-900"
                    >
                      <Save size={17} />
                      Save Changes
                    </button>
                  </div>
                )}
              </div>

              <div className="rounded-2xl bg-white p-6 shadow-sm">
                <h3 className="mb-5 text-lg font-bold text-slate-800">Account Information</h3>
                {renderAccountCards()}
              </div>
            </section>
          ) : isDashboard ? (
            <>
              <section className="flex flex-col justify-between gap-5 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm xl:flex-row xl:items-center xl:px-7">
                <div className="flex min-w-0 items-center gap-4">
                  <button onClick={() => handleNavigation("/profile")} className="shrink-0">
                    <img
                      src={profileImage}
                      alt="Profile"
                      className="h-16 w-16 rounded-full border-4 border-blue-100 object-cover shadow-sm sm:h-20 sm:w-20"
                    />
                  </button>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-blue-700">Welcome Back</p>
                    <h2 className="mt-1 break-words text-2xl font-bold text-slate-800 sm:text-3xl">
                      Hello, {profileName}!
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                      Welcome to your banking dashboard.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-3 xl:justify-end">
                  <span className="flex items-center gap-2 text-sm text-slate-500">
                    <CalendarDays size={17} className="text-blue-700" />
                    {formattedDate}
                  </span>
                  <span className="flex items-center gap-2 text-sm font-medium text-slate-600">
                    <Clock size={17} className="text-blue-700" />
                    {formattedTime}
                  </span>
                  <div className="flex items-center gap-3 rounded-xl bg-green-50 px-4 py-3">
                    <ShieldCheck size={22} className="text-green-600" />
                    <div>
                      <p className="text-sm font-bold text-green-700">Account</p>
                    
                    </div>
                  </div>
                </div>
              </section>

              <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">
                <CircleAlert size={20} className="mt-0.5 shrink-0 text-amber-600" />
                <p className="text-sm leading-6 text-amber-800">
                 Account balances and transactions represent bank funds or completed financial transactions.
                </p>
              </div>

              <section>
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-bold text-slate-800">Account Overview</h3>
                    <p className="mt-1 text-xs text-slate-500">Overview of your accounts</p>
                  </div>
                  <button
                    onClick={() => setShowBalance(!showBalance)}
                    className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-[#0b4a8b] shadow-sm hover:bg-slate-50"
                  >
                    {showBalance ? <EyeOff size={17} /> : <Eye size={17} />}
                    {showBalance ? "Hide Balance" : "Show Balance"}
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                  <div className="flex min-h-52 flex-col justify-between rounded-2xl bg-gradient-to-br from-[#073b78] to-[#1164a8] p-6 text-white shadow-lg">
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-blue-100">Total Account Balance</p>
                      <Wallet size={24} />
                    </div>
                    <div>
                      <h3 className="mt-5 break-words text-2xl font-bold sm:text-3xl">
                        {showBalance ? formatCurrency(totalBalance) : "••••••••••"}
                      </h3>
                      <p className="mt-2 text-xs text-blue-200">Combined account balances</p>
                    </div>
                    <div className="mt-6 flex items-center justify-between border-t border-white/20 pt-4">
                      <span className="text-xs text-blue-100">Account status</span>
                      <span className="rounded-full bg-green-400/20 px-3 py-1 text-xs font-semibold text-green-100"> Active</span>
                    </div>
                  </div>

                  <div className="flex min-h-52 flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                    <div className="flex items-center justify-between">
                      <div className="rounded-xl bg-blue-50 p-3 text-[#0b4a8b]"><Landmark size={23} /></div>
                      <span className="text-xs text-slate-400">**** 4821</span>
                    </div>
                    <div>
                      <p className="mt-5 text-sm text-slate-500">Current Account</p>
                      <h3 className="mt-2 break-words text-2xl font-bold text-slate-800">
                        {showBalance ? formatCurrency(balance) : "••••••••"}
                      </h3>
                      <p className="mt-2 text-xs text-green-600">Account balance</p>
                    </div>
                  </div>

                  <div className="flex min-h-52 flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                    <div className="flex items-center justify-between">
                      <div className="rounded-xl bg-green-50 p-3 text-green-700"><Wallet size={23} /></div>
                      <span className="text-xs text-slate-400">**** 7619</span>
                    </div>
                    <div>
                      <p className="mt-5 text-sm text-slate-500">Savings Account</p>
                      <h3 className="mt-2 break-words text-2xl font-bold text-slate-800">
                        {showBalance ? formatCurrency(savingsBalance) : "••••••••"}
                      </h3>
                      <p className="mt-2 text-xs text-green-600">Account balance</p>
                    </div>
                  </div>
                </div>
              </section>

              <section>
                <div className="mb-5">
                  <h3 className="text-lg font-bold text-slate-800">Quick Services</h3>
                  <p className="mt-1 text-xs text-slate-500">Frequently used dashboard actions</p>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  {[
                    { title: "Add Money", description: "deposit restriction", icon: Plus, action: handleAddMoney },
                    { title: "Transfers", description: "View transfer options", icon: ArrowUpRight, action: () => handleNavigation("/transfers") },
                    { title: "Payments", description: "View payment options", icon: ReceiptText, action: () => handleNavigation("/payments") },
                    { title: "Accounts", description: "View account details", icon: Landmark, action: () => handleNavigation("/accounts") },
                  ].map((service) => {
                    const Icon = service.icon;
                    return (
                      <button
                        key={service.title}
                        onClick={service.action}
                        className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                      >
                        <div className="rounded-xl bg-blue-50 p-3 text-[#0b4a8b]">
                          <Icon size={23} />
                        </div>
                        <div>
                          <p className="font-semibold text-slate-800">{service.title}</p>
                          <p className="mt-1 text-xs text-slate-500">{service.description}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>

              {renderTransactions()}

              <section className="rounded-2xl border border-blue-100 bg-blue-50 p-6">
                <div className="flex items-start gap-4">
                  <div className="rounded-xl bg-white p-3 text-[#0b4a8b] shadow-sm">
                    <ShieldCheck size={25} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-slate-800">Your Account Security</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      Protect your account by keeping your login details private. 
                    </p>
                    <button
                      onClick={() => handleNavigation("/settings")}
                      className="mt-4 text-sm font-bold text-[#0b4a8b]"
                    >
                      Review Settings →
                    </button>
                  </div>
                </div>
              </section>
            </>
          ) : (
            <section className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-slate-800">{currentPage?.title}</h2>
                <p className="mt-1 text-sm text-slate-500">{currentPage?.description}</p>
              </div>
              {renderOtherPage()}
            </section>
          )}
        </main>

        <footer className="border-t border-slate-200 bg-white px-6 py-5 text-center text-xs leading-5 text-slate-500">
           Official Standard Chartered banking service. financial transactions are processed.
        </footer>
      </div>

      {depositRestrictionOpen && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/60 p-4">
          <div className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 p-5">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-amber-50 p-3 text-amber-600">
                  <ShieldCheck size={23} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-800">Deposit Action Restricted</h3>
                  
                </div>
              </div>
              <button
                onClick={() => setDepositRestrictionOpen(false)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                aria-label="Close restriction"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-6">
              <div className="mb-5 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">
                <CircleAlert size={22} className="mt-0.5 shrink-0 text-amber-600" />
                <div>
                  <h4 className="font-bold text-amber-900">Deposit action unavailable</h4>
                  
                </div>
              </div>

              <h4 className="mb-3 font-semibold text-slate-800">Information</h4>
              <div className="space-y-3">
                <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
                  <FileCheck size={19} className="shrink-0 text-[#0b4a8b]" />
                  <span className="text-sm text-slate-600">
                     Bank verification or payment is being performed.
                  </span>
                </div>
                <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
                  <ShieldCheck size={19} className="shrink-0 text-[#0b4a8b]" />
                  <span className="text-sm text-slate-600">
                     payment, fee or transfer is being requested.
                  </span>
                </div>
              </div>

              <div className="mt-5 rounded-xl border border-slate-200 p-4">
                <p className="text-sm font-semibold text-slate-700">support</p>
                <a
                  href="mailto:consultantchamber1@outlook.com?subject=Banking%20Demo%20Support"
                  className="mt-3 flex items-center gap-2 break-all text-sm font-semibold text-[#0b4a8b]"
                >
                  <Mail size={17} />
                  consultantchamber1@outlook.com
                </a>
              </div>

              <button
                onClick={() => setDepositRestrictionOpen(false)}
                className="mt-6 w-full rounded-xl bg-[#073b78] py-3 font-semibold text-white hover:bg-blue-900"
              >
                Close Notification
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}