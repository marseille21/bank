import { useState, type ChangeEvent, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";

import {
  User,
  Mail,
  Phone,
  Camera,
  ShieldCheck,
  Lock,
  Save,
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  CalendarDays,
} from "lucide-react";

import defaultProfileImage from "../assets/WhatsApp Image 2026-12-07 at 04.53.33.jpeg";

interface ProfileData {
  fullName: string;
  email: string;
  phone: string;
  accountNumber: string;
  accountType: string;
}

function Profile() {
  const navigate = useNavigate();

  const [profile, setProfile] = useState<ProfileData>(() => {
    try {
      const saved = localStorage.getItem("banking_demo_profile");

      return saved
        ? { ...{
            fullName: "",
            email: localStorage.getItem("rememberedEmail") || "",
            phone: "",
            accountNumber: "",
            accountType: "Savings Account",
          }, ...JSON.parse(saved) }
        : {
            fullName: "",
            email: localStorage.getItem("rememberedEmail") || "",
            phone: "",
            accountNumber: "",
            accountType: "Savings Account",
          };
    } catch {
      return {
        fullName: "",
        email: localStorage.getItem("rememberedEmail") || "",
        phone: "",
        accountNumber: "",
        accountType: "Savings Account",
      };
    }
  });

  const [profileImage, setProfileImage] = useState(
    localStorage.getItem("banking_demo_profile_image") ||
      defaultProfileImage
  );

  const [savedMessage, setSavedMessage] = useState("");


  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    setProfile((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  
  const handleImageUpload = (
    e: ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image.");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      alert("Please choose an image smaller than 2MB.");
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      if (typeof reader.result === "string") {
        try {
          localStorage.setItem(
            "banking_demo_profile_image",
            reader.result
          );

          setProfileImage(reader.result);
          setSavedMessage("Profile picture updated successfully.");

          setTimeout(() => setSavedMessage(""), 4000);
        } catch {
          setSavedMessage("Unable to save this picture. Try a smaller image.");
        }
      }
    };

    reader.readAsDataURL(file);
  };

  // SAVE PROFILE
  const handleSave = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      localStorage.setItem(
        "banking_demo_profile",
        JSON.stringify(profile)
      );

      setSavedMessage("Profile updated successfully.");

      setTimeout(() => {
        setSavedMessage("");
      }, 4000);
    } catch {
      setSavedMessage("Unable to save profile. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">

      <div className="mx-auto max-w-6xl">

        

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">

          <div>
            <button
              onClick={() => navigate("/dashboard")}
              className="mb-4 flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-blue-700"
            >
              <ArrowLeft size={18} />
              Back to Dashboard
            </button>

            <h1 className="text-3xl font-bold text-slate-900">
              My Profile
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Manage your personal information and account settings.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-blue-100 bg-white px-4 py-3 text-sm font-semibold text-blue-700 shadow-sm">
            <ShieldCheck size={19} />
            Profile Settings
          </div>

        </div>

        

        {savedMessage && (
          <div className="mb-6 flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-semibold text-emerald-700">
            <CheckCircle2 size={20} />
            {savedMessage}
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

    

          <div className="space-y-6">

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

              <div className="flex flex-col items-center text-center">

        

                <div className="relative">

                  <div className="flex h-32 w-32 items-center justify-center overflow-hidden rounded-full border-4 border-blue-100 bg-blue-50">

                    <img
                      src={profileImage}
                      alt="Customer profile"
                      className="h-full w-full object-cover"
                    />

                  </div>

                  <label
                    htmlFor="profileImage"
                    className="absolute bottom-1 right-1 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border-4 border-white bg-blue-700 text-white shadow-lg transition hover:bg-blue-800"
                  >
                    <Camera size={17} />
                  </label>

                  <input
                    id="profileImage"
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />

                </div>

                <h2 className="mt-5 text-xl font-bold text-slate-900">
                  {profile.fullName || "Your Name"}
                </h2>

                <p className="mt-1 break-all text-sm text-slate-500">
                  {profile.email || "Your email address"}
                </p>

                <span className="mt-4 rounded-full bg-emerald-50 px-4 py-2 text-xs font-bold text-emerald-700">
                   CUSTOMER PROFILE
                </span>

                <p className="mt-4 text-xs text-slate-400">
                  Click the camera icon to change your picture.
                </p>

              </div>

            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

              <h3 className="mb-5 font-bold text-slate-900">
                Account Information
              </h3>

              <div className="space-y-5">

                <div className="flex items-center gap-3">

                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                    <CreditCard size={20} />
                  </div>

                  <div>
                    <p className="text-xs text-slate-400">
                      Account Type
                    </p>

                    <p className="mt-1 text-sm font-semibold text-slate-800">
                      {profile.accountType}
                    </p>
                  </div>

                </div>

                <div className="flex items-center gap-3">

                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                    <ShieldCheck size={20} />
                  </div>

                  <div>
                    <p className="text-xs text-slate-400">
                      Account Number
                    </p>

                    <p className="mt-1 text-sm font-semibold text-slate-800">
                      {profile.accountNumber || "Not provided"}
                    </p>
                  </div>

                </div>

                <div className="flex items-center gap-3">

                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50 text-purple-700">
                    <CalendarDays size={20} />
                  </div>

                  <div>
                    <p className="text-xs text-slate-400">
                      Profile Type
                    </p>

                    <p className="mt-1 text-sm font-semibold text-slate-800">
                      Personal Banking
                    </p>
                  </div>

                </div>

              </div>

            </div>

          </div>

          

          <div className="space-y-6 lg:col-span-2">

            

            <form
              onSubmit={handleSave}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
            >

              <div className="mb-7 border-b border-slate-100 pb-5">

                <h2 className="text-xl font-bold text-slate-900">
                  Personal Information
                </h2>

                <p className="mt-2 text-sm text-slate-500">
                  Update your personal details below.
                </p>

              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">

            

                <div>

                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Full Name
                  </label>

                  <div className="relative">

                    <User
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                      type="text"
                      name="fullName"
                      value={profile.fullName}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      className="h-12 w-full rounded-xl border border-slate-200 pl-11 pr-4 text-sm outline-none transition focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10"
                    />

                  </div>

                </div>

        

                <div>

                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Email Address
                  </label>

                  <div className="relative">

                    <Mail
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                      type="email"
                      name="email"
                      value={profile.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      className="h-12 w-full rounded-xl border border-slate-200 pl-11 pr-4 text-sm outline-none transition focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10"
                    />

                  </div>

                </div>

            

                <div>

                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Phone Number
                  </label>

                  <div className="relative">

                    <Phone
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                      type="tel"
                      name="phone"
                      value={profile.phone}
                      onChange={handleChange}
                      placeholder="Enter your phone number"
                      className="h-12 w-full rounded-xl border border-slate-200 pl-11 pr-4 text-sm outline-none transition focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10"
                    />

                  </div>

                </div>

                

                <div>

                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Account Number
                  </label>

                  <div className="relative">

                    <CreditCard
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                      type="text"
                      name="accountNumber"
                      value={profile.accountNumber}
                      onChange={handleChange}
                      placeholder="Enter demo account number"
                      className="h-12 w-full rounded-xl border border-slate-200 pl-11 pr-4 text-sm outline-none transition focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10"
                    />

                  </div>

                </div>

                <div className="sm:col-span-2">

                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Account Type
                  </label>

                  <select
                    name="accountType"
                    value={profile.accountType}
                    onChange={handleChange}
                    className="h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm outline-none transition focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10"
                  >
                    <option>Savings Account</option>
                    <option>Current Account</option>
                    <option>Personal Account</option>
                  </select>

                </div>

              </div>

              

              <div className="mt-8 flex justify-end border-t border-slate-100 pt-6">

                <button
                  type="submit"
                  className="flex h-12 items-center justify-center gap-2 rounded-xl bg-blue-700 px-7 text-sm font-bold text-white shadow-lg shadow-blue-700/20 transition hover:bg-blue-800"
                >
                  <Save size={18} />
                  Save Profile
                </button>

              </div>

            </form>

            

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">

              <div className="flex items-start gap-4">

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                  <Lock size={23} />
                </div>

                <div className="flex-1">

                  <h2 className="font-bold text-slate-900">
                    Security Settings
                  </h2>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    Manage your password and account security.
                  </p>

                  <div className="mt-5 flex items-center justify-between gap-4 rounded-xl border border-slate-100 bg-slate-50 p-4">

                    <div>
                      <p className="text-sm font-semibold text-slate-800">
                        Password
                      </p>

                      <p className="mt-1 text-xs text-slate-500">
                        Keep your login credentials secure.
                      </p>
                    </div>

                    <span className="rounded-lg bg-blue-100 px-3 py-2 text-xs font-bold text-blue-700">
                      Protected
                    </span>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

        <p className="mt-8 text-center text-xs text-slate-400">
          © 2026Standard Chartered Bank. All rights reserved.
        </p>

      </div>

    </div>
  );
}

export default Profile;