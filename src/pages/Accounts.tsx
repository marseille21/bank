import {
  ArrowDownLeft,
  ArrowUpRight,
  Wallet,
  PiggyBank,
  Eye,
  CreditCard,
  ChevronRight,
  ShieldCheck,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

const formatMoney = (amount: number) =>
  new Intl.NumberFormat("en-GH", {
    style: "currency",
    currency: "GHS",
    minimumFractionDigits: 2,
  }).format(amount);

const accounts = [
  {
    name: "Current Account",
    number: "•••• •••• 4821",
    balance: 3500000,
    type: "Everyday Banking",
    icon: Wallet,
  },
  {
    name: "Savings Account",
    number: "•••• •••• 7619",
    balance: 1214992,
    type: "Personal Savings",
    icon: PiggyBank,
  },
];

const transactions = [
  {
    name: "Salary Payment",
    date: "07 December 2026",
    amount: 12500,
    incoming: true,
  },
  {
    name: "Electricity Bill",
    date: "05 December 2026",
    amount: 850,
    incoming: false,
  },
  {
    name: "Grocery Shopping",
    date: "03 December 2026",
    amount: 1250,
    incoming: false,
  },
  {
    name: "Received Transfer",
    date: "01 December 2026",
    amount: 5000,
    incoming: true,
  },
];

export default function Accounts() {
  const navigate = useNavigate();

  const totalBalance = accounts.reduce(
    (total, account) => total + account.balance,
    0
  );

  return (
    <div className="min-h-screen bg-[#f3f6f9] text-[#18344f]">
      <header className="flex items-center justify-between bg-[#003b71] px-6 py-5 text-white">
        <div>
          <h1 className="text-xl font-bold tracking-wide">
            Standard Chartered Bank
          </h1>
         
        </div>

        <button
          onClick={() => navigate("/dashboard")}
          className="rounded-lg border border-white/40 px-4 py-2 text-sm hover:bg-white/10"
        >
          Back to Dashboard
        </button>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-10">
        <div className="mb-8">
          <p className="mb-2 text-sm text-gray-500">
            Dashboard / Accounts
          </p>

          <h2 className="text-3xl font-bold">
            My Accounts
          </h2>

      
        </div>

        <section className="mb-6 rounded-2xl bg-[#003b71] p-6 text-white shadow-lg">
          <div className="flex items-center gap-3 text-blue-100">
            <Eye size={18} />
            <span className="text-sm">Total Balance</span>
          </div>

          <h3 className="mt-4 text-3xl font-bold md:text-4xl">
            {formatMoney(totalBalance)}
          </h3>
 

          <div className="mt-6 flex items-center gap-2 text-sm text-green-300">
            <ShieldCheck size={18} />
             Account information
          </div>
        </section>

        <section className="mb-10">
          <h3 className="mb-5 text-xl font-bold">
            Your Accounts
          </h3>

          <div className="grid gap-6 md:grid-cols-2">
            {accounts.map((account) => {
              const Icon = account.icon;

              return (
                <div
                  key={account.name}
                  className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#eaf3fa] text-[#003b71]">
                      <Icon size={25} />
                    </div>

                    <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                      Active 
                    </span>
                  </div>

                  <h4 className="mt-5 text-lg font-bold">
                    {account.name}
                  </h4>

                  <p className="mt-1 text-sm text-gray-500">
                    {account.type}
                  </p>

                  <p className="mt-5 text-sm text-gray-500">
                    Account number
                  </p>

                  <p className="font-semibold tracking-wider">
                    {account.number}
                  </p>

                  <div className="mt-6 border-t border-gray-100 pt-5">
                    <p className="text-sm text-gray-500">
                      Available balance
                    </p>

                    <p className="mt-1 text-2xl font-bold text-[#003b71]">
                      {formatMoney(account.balance)}
                    </p>
                  </div>

                  <button
                    onClick={() => navigate("/transactions")}
                    className="mt-5 flex w-full items-center justify-between rounded-lg bg-[#f0f5f9] px-4 py-3 text-sm font-semibold text-[#003b71] hover:bg-[#e3edf5]"
                  >
                    View Transactions
                    <ChevronRight size={18} />
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold">
                Recent Account Activity
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                 Transactions 
              </p>
            </div>

            <CreditCard className="text-[#009b78]" size={26} />
          </div>

          <div className="divide-y divide-gray-100">
            {transactions.map((transaction, index) => (
              <div
                key={index}
                className="flex items-center justify-between gap-3 py-5"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-full ${
                      transaction.incoming
                        ? "bg-green-50 text-green-600"
                        : "bg-red-50 text-red-500"
                    }`}
                  >
                    {transaction.incoming ? (
                      <ArrowDownLeft size={20} />
                    ) : (
                      <ArrowUpRight size={20} />
                    )}
                  </div>

                  <div>
                    <p className="font-semibold">
                      {transaction.name}
                    </p>

                    <p className="text-xs text-gray-500">
                      {transaction.date}
                    </p>
                  </div>
                </div>

                <p
                  className={`whitespace-nowrap font-bold ${
                    transaction.incoming
                      ? "text-green-600"
                      : "text-red-500"
                  }`}
                >
                  {transaction.incoming ? "+" : "-"}
                  {formatMoney(transaction.amount)}
                </p>
              </div>
            ))}
          </div>
        </section>

        
      </main>
    </div>
  );
}