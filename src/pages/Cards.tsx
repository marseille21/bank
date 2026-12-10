import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  CreditCard,
  Lock,
  Unlock,
  Eye,
  EyeOff,
  Plus,
  ShieldCheck,
} from "lucide-react";

export default function Cards() {
  const navigate = useNavigate();

  const [frozen, setFrozen] = useState(false);
  const [showNumber, setShowNumber] = useState(false);
  const [message, setMessage] = useState("");

  function toggleFreeze() {
    setFrozen((previous) => !previous);
    setMessage(
      frozen
        ? "Your demo card has been unfrozen."
        : "Your demo card has been frozen."
    );
  }

  return (
    <div className="min-h-screen bg-[#f4f7fa] p-5 sm:p-8 lg:p-10">
      <div className="mx-auto max-w-6xl">
        <button
          onClick={() => navigate("/dashboard")}
          className="mb-6 flex items-center gap-2 text-sm font-semibold text-[#003b71]"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </button>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#003b71]">
            My Cards
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            View and manage your bank cards.
          </p>
        </div>

        <div className="grid gap-7 lg:grid-cols-2">
          <section className="rounded-2xl bg-white p-6 shadow-sm">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="font-bold text-[#003b71]">
                Debit Card
              </h2>

              <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-[#009b78]">
             card
              </span>
            </div>

            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#003b71] via-[#00547d] to-[#009b78] p-6 text-white shadow-xl">
              <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full border-[25px] border-white/10" />
              <div className="absolute -bottom-20 right-16 h-48 w-48 rounded-full border-[25px] border-white/10" />

              <div className="relative flex items-center justify-between">
                <div>
                  <p className="text-xs tracking-[3px] text-white/70">
                    Standard Chartered Bank
                  </p>
                  <p className="mt-1 text-sm font-semibold">
                    Debit Card
                  </p>
                </div>

                <CreditCard size={34} />
              </div>

              <div className="relative mt-10">
                <p className="text-xs text-white/70">Card number</p>

                <div className="mt-2 flex items-center gap-3">
                  <p className="text-xl font-semibold tracking-[3px]">
                    {showNumber
                      ? "0000 0000 0000 4821"
                      : "•••• •••• •••• 4821"}
                  </p>

                  <button
                    type="button"
                    onClick={() => setShowNumber(!showNumber)}
                    aria-label="Toggle card number visibility"
                  >
                    {showNumber ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
              </div>

              <div className="relative mt-8 flex items-end justify-between">
                <div>
                  <p className="text-[10px] uppercase text-white/60">
                    Card holder
                  </p>
                  <p className="mt-1 font-semibold">
                     CUSTOMER
                  </p>
                </div>

                <div>
                  <p className="text-[10px] uppercase text-white/60">
                    Expires
                  </p>
                  <p className="mt-1 font-semibold">12/29</p>
                </div>

                <p className="text-xl font-bold italic">GB</p>
              </div>
            </div>

            <div
              className={`mt-5 rounded-xl p-4 text-sm ${
                frozen
                  ? "bg-red-50 text-red-600"
                  : "bg-green-50 text-[#009b78]"
              }`}
            >
              <div className="flex items-center gap-2 font-semibold">
                {frozen ? <Lock size={18} /> : <ShieldCheck size={18} />}
                {frozen ? "Card frozen" : "Card active"}
              </div>

              <p className="mt-2 text-xs">
                {frozen
                  ? "This card is currently frozen."
                  : "This card is currently active."}
              </p>
            </div>

            <button
              type="button"
              onClick={toggleFreeze}
              className={`mt-5 flex w-full items-center justify-center gap-2 rounded-xl py-3 font-semibold text-white ${
                frozen
                  ? "bg-[#009b78] hover:bg-[#008568]"
                  : "bg-red-500 hover:bg-red-600"
              }`}
            >
              {frozen ? <Unlock size={18} /> : <Lock size={18} />}
              {frozen ? "Unfreeze Card" : "Freeze Card"}
            </button>

            {message && (
              <p className="mt-3 text-center text-sm text-[#009b78]">
                {message}
              </p>
            )}
          </section>

          <section className="space-y-5">
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <h2 className="font-bold text-[#003b71]">
                Card Information
              </h2>

              <div className="mt-5 space-y-5">
                <div className="flex justify-between gap-3 text-sm">
                  <span className="text-gray-500">Card type</span>
                  <span className="font-semibold">Debit Card</span>
                </div>

                <div className="flex justify-between gap-3 text-sm">
                  <span className="text-gray-500">Linked account</span>
                  <span className="font-semibold">•••• 4821</span>
                </div>

                <div className="flex justify-between gap-3 text-sm">
                  <span className="text-gray-500">Expiry date</span>
                  <span className="font-semibold">12/29</span>
                </div>

                <div className="flex justify-between gap-3 text-sm">
                  <span className="text-gray-500">Card status</span>
                  <span
                    className={`font-semibold ${
                      frozen ? "text-red-500" : "text-[#009b78]"
                    }`}
                  >
                    {frozen ? "Frozen" : "Active"}
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-blue-100 bg-blue-50 p-6">
              <div className="flex items-center gap-3">
                <ShieldCheck className="text-[#003b71]" size={24} />
                <h3 className="font-bold text-[#003b71]">
                  Card Security
                </h3>
              </div>

              <p className="mt-3 text-sm leading-6 text-gray-600">
                Never share your card details, PIN, or security codes.
                
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                setMessage("Additional demo cards are coming soon.")
              }
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#003b71] bg-white py-4 font-semibold text-[#003b71] hover:bg-blue-50"
            >
              <Plus size={19} />
              Request Another Card
            </button>
          </section>
        </div>
      </div>
    </div>
  );
}