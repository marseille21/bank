import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ReceiptText,
  Zap,
  Wifi,
  Smartphone,
  Droplets,
  CheckCircle2,
  CircleAlert,
} from "lucide-react";

const paymentTypes = [
  { name: "Electricity", icon: Zap },
  { name: "Internet", icon: Wifi },
  { name: "Airtime", icon: Smartphone },
  { name: "Water", icon: Droplets },
];

export default function Payments() {
  const navigate = useNavigate();

  const [category, setCategory] = useState("Electricity");
  const [reference, setReference] = useState("");
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");
  const [showReview, setShowReview] = useState(false);

  function handleReview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!reference.trim() || Number(amount) <= 0) {
      setMessage("Enter a valid reference and payment amount.");
      return;
    }

    setMessage("");
    setShowReview(true);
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
            Payments
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Explore payment services in this banking.
          </p>
        </div>

        <div className="mb-7 rounded-2xl border border-blue-100 bg-blue-50 p-5">
          <div className="flex items-start gap-3">
            <CircleAlert className="mt-1 text-[#003b71]" size={21} />
            <div>
              <h3 className="font-semibold text-[#003b71]">
                 payment services
              </h3>
              <p className="mt-1 text-sm leading-6 text-gray-600">
                You can review payment details 
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-7 lg:grid-cols-[1fr_1.2fr]">
          <section className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="mb-5 font-bold text-[#003b71]">
              Select Payment Type
            </h2>

            <div className="grid grid-cols-2 gap-5">
              {paymentTypes.map((item) => {
                const Icon = item.icon;
                const active = category === item.name;

                return (
                  <button
                    type="button"
                    key={item.name}
                    onClick={() => {
                      setCategory(item.name);
                      setShowReview(false);
                      setMessage("");
                    }}
                    className={`rounded-xl border p-5 text-left transition ${
                      active
                        ? "border-[#009b78] bg-green-50"
                        : "border-gray-100 hover:border-gray-300"
                    }`}
                  >
                    <Icon
                      size={25}
                      className={
                        active ? "text-[#009b78]" : "text-[#003b71]"
                      }
                    />

                    <p className="mt-4 text-sm font-semibold text-[#003b71]">
                      {item.name}
                    </p>
                  </button>
                );
              })}
            </div>
          </section>

          <section className="rounded-2xl bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-[#009b78]">
                <ReceiptText size={23} />
              </div>

              <div>
                <h2 className="font-bold text-[#003b71]">
                  Payment Details
                </h2>
                <p className="text-xs text-gray-500">
                  Selected service: {category}
                </p>
              </div>
            </div>

            <form onSubmit={handleReview} className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Payment Reference
                </label>

                <input
                  value={reference}
                  onChange={(event) => setReference(event.target.value)}
                  placeholder="Enter customer or reference number"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#009b78]"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Amount (GH₵)
                </label>

                <input
                  type="number"
                  min="0.01"
                  step="0.01"
                  value={amount}
                  onChange={(event) => setAmount(event.target.value)}
                  placeholder="Enter amount"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#009b78]"
                  required
                />
              </div>

              {message && (
                <p className="text-sm text-red-600">{message}</p>
              )}

              <button
                type="submit"
                className="w-full rounded-xl bg-[#003b71] py-3 font-semibold text-white hover:bg-[#002e58]"
              >
                Review Payment
              </button>
            </form>

            {showReview && (
              <div className="mt-6 rounded-xl border border-green-200 bg-green-50 p-5">
                <div className="flex items-center gap-2 text-[#009b78]">
                  <CheckCircle2 size={21} />
                  <h3 className="font-bold">Payment details reviewed</h3>
                </div>

                <div className="mt-4 space-y-3 text-sm">
                  <p className="flex justify-between gap-3">
                    <span className="text-gray-500">Service</span>
                    <strong>{category}</strong>
                  </p>

                  <p className="flex justify-between gap-3">
                    <span className="text-gray-500">Reference</span>
                    <strong>{reference}</strong>
                  </p>

                  <p className="flex justify-between gap-3">
                    <span className="text-gray-500">Amount</span>
                    <strong>
                      GH₵ {Number(amount).toLocaleString("en-GH", {
                        minimumFractionDigits: 2,
                      })}
                    </strong>
                  </p>

                  <p className="flex justify-between gap-3">
                    <span className="text-gray-500">Status</span>
                    <strong className="text-yellow-700">
                       paid
                    </strong>
                  </p>
                </div>
 
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}