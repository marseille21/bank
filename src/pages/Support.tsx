import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Headphones,
  Mail,
  MessageCircle,
  ChevronDown,
  ShieldCheck,
  Clock,
  Phone,
} from "lucide-react";

const faqs = [
  {
    question: "How do I add money to my account?",
    answer:
      "Open your Dashboard and select Add Money. In this demonstration, the feature only updates the displayed demo balance. It does not deposit real funds.",
  },
  {
    question: "How do I make a transfer?",
    answer:
      "Open Transfers from the Dashboard, enter the fictional recipient details and review the transfer. The demonstration does not send money to another account.",
  },
  {
    question: "Why is a transfer restricted?",
    answer:
      "A transfer may be shown as restricted in this demonstration to illustrate an additional identity or source-of-funds review. No money is deducted and no payment is required to unlock a transfer.",
  },
  {
    question: "How can I manage my card?",
    answer:
      "Open My Cards to view the demonstration card and try the freeze and unfreeze controls. These controls do not affect a real bank card.",
  },
  {
    question: "How do I update my profile?",
    answer:
      "Open Settings to update the profile information and notification preferences available in this demonstration.",
  },
];

export default function Support() {
  const navigate = useNavigate();

  const [openFAQ, setOpenFAQ] = useState<number | null>(0);
  const [search, setSearch] = useState("");

  const filteredFAQs = faqs.filter((faq) =>
    faq.question.toLowerCase().includes(search.toLowerCase())
  );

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

        {/* HEADER */}
        <section className="overflow-hidden rounded-2xl bg-gradient-to-r from-[#003b71] to-[#009b78] p-7 text-white shadow-lg sm:p-10">
          <div className="flex items-center gap-3">
            <Headphones size={32} />
            <span className="text-sm font-semibold tracking-widest">
              CUSTOMER SUPPORT
            </span>
          </div>

          <h1 className="mt-6 text-3xl font-bold sm:text-4xl">
            How can we help you?
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-6 text-white/80">
            Find answers to common questions and contact the
           support team.
          </p>

          <div className="mt-7">
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search frequently asked questions..."
              className="w-full max-w-xl rounded-xl border border-white/20 bg-white px-5 py-4 text-sm text-gray-800 outline-none placeholder:text-gray-400"
            />
          </div>
        </section>

        
        <section className="mt-8 grid gap-5 md:grid-cols-3">
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-[#003b71]">
              <Mail size={23} />
            </div>

            <h3 className="mt-5 font-bold text-[#003b71]">
              Email Support
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Contact the demo support team by email.
            </p>

            <a
              href="mailto:consultantchamber1@outlook.com?subject=Global%20Banking%20Demo%20Support"
              className="mt-4 inline-block break-all text-sm font-semibold text-[#009b78] hover:underline"
            >
              consultantchamber1@outlook.com
            </a>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-[#009b78]">
              <MessageCircle size={23} />
            </div>

            <h3 className="mt-5 font-bold text-[#003b71]">
              Help Centre
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              Browse answers to common questions about the app.
            </p>

            <button
              type="button"
              onClick={() =>
                document
                  .getElementById("faq")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="mt-4 text-sm font-semibold text-[#009b78] hover:underline"
            >
              Browse FAQs →
            </button>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
              <Clock size={23} />
            </div>

            <h3 className="mt-5 font-bold text-[#003b71]">
              Support Hours
            </h3>

           

            <p className="mt-4 text-sm font-semibold text-[#009b78]">
              Email assistance
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section
          id="faq"
          className="mt-9 rounded-2xl bg-white p-6 shadow-sm sm:p-8"
        >
          <h2 className="text-xl font-bold text-[#003b71]">
            Frequently Asked Questions
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Find answers about using the Global Banking demonstration.
          </p>

          <div className="mt-6 space-y-3">
            {filteredFAQs.length === 0 && (
              <p className="rounded-xl bg-gray-50 p-5 text-sm text-gray-500">
                No matching questions found.
              </p>
            )}

            {filteredFAQs.map((faq) => {
              const originalIndex = faqs.indexOf(faq);
              const isOpen = openFAQ === originalIndex;

              return (
                <div
                  key={faq.question}
                  className="overflow-hidden rounded-xl border border-gray-100"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpenFAQ(isOpen ? null : originalIndex)
                    }
                    className="flex w-full items-center justify-between gap-4 p-5 text-left"
                  >
                    <span className="text-sm font-semibold text-[#003b71]">
                      {faq.question}
                    </span>

                    <ChevronDown
                      size={19}
                      className={`shrink-0 text-[#009b78] transition ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="border-t border-gray-100 bg-gray-50 px-5 py-4">
                      <p className="text-sm leading-6 text-gray-600">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
        
        <section className="mt-7 rounded-2xl border border-green-100 bg-green-50 p-6">
          <div className="flex items-start gap-3">
            <ShieldCheck
              size={24}
              className="mt-1 shrink-0 text-[#009b78]"
            />

            <div>
              <h3 className="font-bold text-[#006b55]">
                Security Reminder
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-600">
                Never share your password, PIN, one-time passcodes,
                or private banking information with anyone.
              </p>
            </div>
          </div>
        </section>

        <footer className="mt-8 border-t border-gray-200 py-6 text-center text-xs text-gray-400">
          Global Banking App.
          Affiliated with Standard Chartered Bank.
        </footer>
      </div>
    </div>
  );
}