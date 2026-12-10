  import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  LockKeyhole,
  AlertTriangle,
  Clock3,
  Landmark,
  UserRound,
  Wallet,
  CheckCircle2,
  X,
  Eye,
  Bell,
  Menu,
  FileText,
  Info,
  Receipt,
} from "lucide-react";

const formatMoney = (amount: number) =>
  new Intl.NumberFormat("en-GH", {
    style: "currency",
    currency: "GHS",
    minimumFractionDigits: 2,
  }).format(amount);

export default function Transfers() {
  const navigate = useNavigate();

  const [recipient, setRecipient] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [bankName, setBankName] = useState("");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");

  const [error, setError] = useState("");
  const [showRestriction, setShowRestriction] = useState(false);
  const [showBalance, setShowBalance] = useState(true);
  const [mobileMenu, setMobileMenu] = useState(false);

  const availableBalance = 3500000;

  // Demonstration-only tax assessment amount.
  const demoTaxAssessment = 237000;

  const username = "Ruby Ribeiro";

  const handleTransfer = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setError("");

    const transferAmount = Number(amount);

    if (
      !recipient.trim() ||
      !accountNumber.trim() ||
      !bankName.trim()
    ) {
      setError("Please complete all recipient information.");
      return;
    }

    if (!Number.isFinite(transferAmount) || transferAmount <= 0) {
      setError("Please enter a valid transfer amount.");
      return;
    }

    if (transferAmount > availableBalance) {
      setError("The amount exceeds your available demo balance.");
      return;
    }

    setShowRestriction(true);
  };

  const closeRestriction = () => {
    setShowRestriction(false);
  };

  const openRestriction = () => {
    setShowRestriction(true);
  };

  const resetForm = () => {
    setRecipient("");
    setAccountNumber("");
    setBankName("");
    setAmount("");
    setDescription("");
    setError("");
    setShowRestriction(false);
  };

  return (
    <div className="min-h-screen bg-[#f3f6fa] text-[#18344f]">

    
      <header className="sticky top-0 z-40 border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">

          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#003b71] text-white">
              <Landmark size={24} />
            </div>

            <div>
              <h1 className="text-base font-bold text-[#003b71] md:text-lg">
                Banking App
              </h1>
              <p className="text-[9px] tracking-[2px] text-gray-400">
                DIGITAL BANKING
              </p>
            </div>
          </div>

          <div className="hidden items-center gap-5 md:flex">
            <button
              onClick={() => navigate("/dashboard")}
              className="text-sm font-semibold text-gray-600 hover:text-[#003b71]"
            >
              Dashboard
            </button>

            <button
              onClick={() => navigate("/profile")}
              className="text-sm font-semibold text-gray-600 hover:text-[#003b71]"
            >
              Profile
            </button>

            <button
              onClick={() => navigate("/settings")}
              className="text-sm font-semibold text-gray-600 hover:text-[#003b71]"
            >
              Settings
            </button>

            <Bell size={20} className="text-gray-500" />

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-bold text-[#003b71]">
              RR
            </div>
          </div>

          <button
            onClick={() => setMobileMenu(!mobileMenu)}
            className="rounded-lg p-2 text-[#003b71] md:hidden"
          >
            {mobileMenu ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {mobileMenu && (
          <div className="space-y-1 border-t border-gray-100 bg-white p-4 md:hidden">
            {[
              ["Dashboard", "/dashboard"],
              ["Profile", "/profile"],
              ["Settings", "/settings"],
            ].map(([label, path]) => (
              <button
                key={path}
                onClick={() => {
                  navigate(path);
                  setMobileMenu(false);
                }}
                className="block w-full rounded-lg p-3 text-left text-sm hover:bg-gray-50"
              >
                {label}
              </button>
            ))}
          </div>
        )}
      </header>

  

      <main className="mx-auto max-w-7xl space-y-8 px-5 py-8 md:px-8 md:py-10">

    

        

        

        <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold text-[#008c72]">
              PERSONAL BANKING
            </p>

            <h2 className="mt-2 text-3xl font-bold text-[#003b71] md:text-4xl">
              Transfers
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Welcome back, {username}
            </p>

            <p className="mt-2 text-sm text-gray-500">
              Manage your outgoing payment requests.
            </p>
          </div>

          <button
            onClick={() => navigate("/dashboard")}
            className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-[#003b71] shadow-sm hover:bg-gray-50"
          >
            <ArrowLeft size={18} />
            Dashboard
          </button>
        </section>

    

        <section className="grid gap-5 md:grid-cols-3">

          <div className="rounded-2xl bg-gradient-to-br from-[#003b71] to-[#007f78] p-6 text-white shadow-lg md:col-span-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 text-blue-100">
                <Wallet size={22} />
                <span className="text-sm">
                  Available Balance
                </span>
              </div>

              <button
                onClick={() => setShowBalance(!showBalance)}
                className="rounded-lg p-2 hover:bg-white/10"
              >
                <Eye size={19} />
              </button>
            </div>

            <h3 className="mt-6 break-words text-3xl font-bold md:text-4xl">
              {showBalance
                ? formatMoney(availableBalance)
                : "••••••••••"}
            </h3>

            <p className="mt-4 text-xs text-blue-100">
             current account •••• 4821
            </p>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-green-700">
              <ShieldCheck size={25} />
            </div>

            <h3 className="mt-4 font-bold text-[#003b71]">
              Transfer Protection
            </h3>
 

            <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-green-700">
              <CheckCircle2 size={16} />
              Security active
            </div>
          </div>
        </section>

        

        <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-xl font-bold text-[#003b71]">
                Transfer Centre
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                Manage transfer requests and review account restrictions.
              </p>
            </div>

            <button
              type="button"
              onClick={openRestriction}
              className="flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-5 py-3 text-sm font-bold text-red-700 transition hover:bg-red-100"
            >
              <AlertTriangle size={18} />
              View Transfer Restriction
            </button>
          </div>
        </section>

    

        <section className="grid items-start gap-7 lg:grid-cols-[1.5fr_0.8fr]">

          <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm md:p-8">

            <div className="mb-7 flex items-center gap-3 border-b border-gray-100 pb-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-[#003b71]">
                <ArrowUpRight size={25} />
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#003b71]">
                  New Transfer
                </h3>

                <p className="mt-1 text-xs text-gray-500">
                  Enter recipient information below.
                </p>
              </div>
            </div>

            <form onSubmit={handleTransfer} className="space-y-5">

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Recipient Full Name
                </label>

                <div className="flex items-center gap-3 rounded-xl border border-gray-200 px-4 focus-within:border-[#00a982]">
                  <UserRound size={19} className="text-gray-400" />

                  <input
                    value={recipient}
                    onChange={(event) => setRecipient(event.target.value)}
                    placeholder="Enter recipient's full name"
                    className="w-full py-4 text-sm outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Account Number
                </label>

                <div className="flex items-center gap-3 rounded-xl border border-gray-200 px-4 focus-within:border-[#00a982]">
                  <Landmark size={19} className="text-gray-400" />

                  <input
                    value={accountNumber}
                    onChange={(event) => setAccountNumber(event.target.value)}
                    placeholder="Enter recipient account number"
                    className="w-full py-4 text-sm outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Recipient Bank
                </label>

                <input
                  value={bankName}
                  onChange={(event) => setBankName(event.target.value)}
                  placeholder="Enter bank name"
                  className="w-full rounded-xl border border-gray-200 px-4 py-4 text-sm outline-none focus:border-[#00a982]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Transfer Amount
                </label>

                <div className="flex items-center rounded-xl border border-gray-200 px-4 focus-within:border-[#00a982]">
                  <span className="mr-3 font-semibold text-gray-500">
                    GH₵
                  </span>

                  <input
                    type="number"
                    min="0.01"
                    step="0.01"
                    value={amount}
                    onChange={(event) => setAmount(event.target.value)}
                    placeholder="0.00"
                    className="w-full py-4 text-lg font-bold outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Payment Description (Optional)
                </label>

                <textarea
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                  placeholder="What is this transfer for?"
                  rows={3}
                  className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#00a982]"
                />
              </div>

              {error && (
                <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#003b71] py-4 text-sm font-bold text-white transition hover:bg-[#07518b]"
              >
                Review Transfer
                <ArrowRight size={19} />
              </button>

            </form>
          </div>

      

          <div className="space-y-5">

            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <h3 className="font-bold text-[#003b71]">
                Transfer Information
              </h3>

              <div className="mt-5 space-y-6">

                <div className="flex gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#003b71]">
                    <ShieldCheck size={20} />
                  </div>

                  <div>
                    <p className="text-sm font-semibold">
                      Security checks
                    </p>

                    <p className="mt-1 text-xs leading-5 text-gray-500">
                      Transfer requests may require additional verification.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-700">
                    <Clock3 size={20} />
                  </div>

                  <div>
                    <p className="text-sm font-semibold">
                      Review status
                    </p>

                    <p className="mt-1 text-xs leading-5 text-gray-500">
                      Review transfer details before proceeding.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-700">
                    <LockKeyhole size={20} />
                  </div>

                  <div>
                    <p className="text-sm font-semibold">
                      Data protection
                    </p>

                    <p className="mt-1 text-xs leading-5 text-gray-500">
                      Never share passwords, PINs or sensitive banking credentials.
                    </p>
                  </div>
                </div>

              </div>
            </div>

            <div className="rounded-2xl border border-blue-100 bg-blue-50 p-6">
              <div className="flex items-center gap-2 font-bold text-[#003b71]">
                <ShieldCheck size={20} />
                Important Notice
              </div>

              
            </div>

          </div>
        </section>
      </main>

      

      {showRestriction && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center overflow-y-auto bg-slate-950/70 p-4">

          <div className="my-auto w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-2xl">

            

            <div className="flex items-center justify-between border-b border-gray-100 p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-600">
                  <AlertTriangle size={24} />
                </div>

                <div>
                  <h3 className="font-bold text-[#003b71]">
                    Transfer Restriction
                  </h3>

                  <p className="text-xs text-gray-500">
                    compliance notification
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={closeRestriction}
                className="rounded-lg p-2 text-gray-400 hover:bg-gray-100"
              >
                <X size={21} />
              </button>
            </div>

            

            <div className="max-h-[80vh] space-y-5 overflow-y-auto p-6">

              

              <div className="rounded-2xl border border-red-200 bg-red-50 p-5">
                <h4 className="font-bold text-red-800">
                  Transfer restricted
                </h4>

                 
              </div>

          

              <div className="rounded-xl border border-gray-200 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
                  Transfer Summary
                </p>

                <div className="mt-4 space-y-4 text-sm">

                  <div className="flex justify-between gap-3">
                    <span className="text-gray-500">Recipient</span>
                    <span className="break-all text-right font-semibold">
                      {recipient || "Not provided"}
                    </span>
                  </div>

                  <div className="flex justify-between gap-3">
                    <span className="text-gray-500">Account Number</span>
                    <span className="break-all text-right font-semibold">
                      {accountNumber || "Not provided"}
                    </span>
                  </div>

                  <div className="flex justify-between gap-3">
                    <span className="text-gray-500">Bank</span>
                    <span className="text-right font-semibold">
                      {bankName || "Not provided"}
                    </span>
                  </div>

                  <div className="flex justify-between gap-3">
                    <span className="text-gray-500">Amount</span>
                    <span className="font-bold text-[#003b71]">
                      {amount
                        ? formatMoney(Number(amount))
                        : "Not provided"}
                    </span>
                  </div>

                  <div className="flex justify-between gap-3">
                    <span className="text-gray-500">Status</span>
                    <span className="font-bold text-red-600">
                      Restricted
                    </span>
                  </div>

                </div>
              </div>

              

              <div className="overflow-hidden rounded-2xl border border-amber-300 bg-amber-50">

                <div className="flex items-center gap-3 border-b border-amber-200 p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                    <Receipt size={22} />
                  </div>

                  <div>
                    <h4 className="font-bold text-amber-900">
                      Tax Assessment
                    </h4>

                   
                  </div>
                </div>

                <div className="p-5">

                  <p className="text-xs text-amber-800">
                    Displayed tax amount
                  </p>

                  <h3 className="mt-2 break-words text-3xl font-extrabold text-amber-900 sm:text-4xl">
                    {formatMoney(demoTaxAssessment)}
                  </h3>

                  <div className="mt-4 flex items-start gap-2 rounded-xl bg-white/70 p-3 text-xs leading-5 text-amber-900">
                    <Info size={17} className="mt-0.5 shrink-0" />

                    <p>
                       Your outgoing transfer has been temporarily restricted due to an outstanding tax liability of GH₵237,000.00.

This restriction has been placed pending tax compliance verification and confirmation of the applicable tax assessment. Before the transfer can proceed, the outstanding liability must be reviewed and verified through the appropriate tax authority.

Your transaction will remain on hold until the required compliance checks have been completed. Please refer to your official tax assessment for payment instructions and further information.
                    </p>
                  </div>

                </div>
              </div>

              

              <div className="rounded-xl border border-blue-200 bg-blue-50 p-4">

                <h4 className="flex items-center gap-2 text-sm font-bold text-[#003b71]">
                  <ShieldCheck size={18} />
                  Verification Review
                </h4>

                <ul className="mt-3 space-y-3 text-xs leading-5 text-gray-600">

                  <li className="flex items-start gap-2">
                    <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-blue-700" />
                    Confirm customer identity.
                  </li>

                  <li className="flex items-start gap-2">
                    <FileText size={15} className="mt-0.5 shrink-0 text-blue-700" />
                    Review source-of-funds documentation.
                  </li>

                  <li className="flex items-start gap-2">
                    <ShieldCheck size={15} className="mt-0.5 shrink-0 text-blue-700" />
                    Complete the compliance review.
                  </li>

                </ul>
              </div>

              {/* FINAL NOTICE */}

              <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
                <div className="flex items-center gap-2 text-sm font-bold text-gray-700">
                  <LockKeyhole size={17} />
                  Transaction Security
                </div>

               
              </div>

          

              <button
                type="button"
                onClick={closeRestriction}
                className="w-full rounded-xl bg-[#003b71] py-4 text-sm font-bold text-white transition hover:bg-[#07518b]"
              >
                Close Notification
              </button>

              <button
                type="button"
                onClick={resetForm}
                className="w-full rounded-xl border border-gray-200 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50"
              >
                Clear Transfer Form
              </button>

            </div>
          </div>
        </div>
      )}

     

    </div>
  );
}