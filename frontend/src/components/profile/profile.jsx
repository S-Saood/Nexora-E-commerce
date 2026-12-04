
import {
  LogOut,
  RefreshCw,
  ArrowLeft,
  ShieldCheck,
} from "lucide-react";

export default function Profile() {
  // Temporary user data
  const user = {
    name: "Saood Mian",
    email: "saood@example.com",
    memberSince: "November 30, 2026",
  };

  const firstLetter = user.name.charAt(0).toUpperCase();

  return (
    <div className="min-h-screen bg-[#fafbf9] text-[#17251e]">

      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 py-6 md:px-12 lg:px-20">

        {/* Logo */}
        <a href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#153d2b] text-lg font-bold text-white">
            N
          </div>
          <span className="text-xl font-bold tracking-tight">
            nexora<span className="text-[#749b64]">.</span>
          </span>
        </a>

        {/* Logout */}
        <button
          type="button"
          className="flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-gray-600 transition hover:bg-red-50 hover:text-red-600"
        >
          <LogOut size={16} />
          Sign out
        </button>
      </nav>

      {/* Main Content */}
      <main className="mx-auto flex max-w-5xl flex-col px-6 pb-12 pt-12 md:px-12 md:pt-20">

        {/* Greeting */}
        <div className="mb-10">
          <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.25em] text-[#749b64]">
            • You're right where you belong
          </p>

          <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
            Hello, {user.name.split(" ")[0]}.
          </h1>

          <p className="mt-3 text-sm text-gray-500 md:text-base">
            You're all set. This is your little corner of Nexora.
          </p>
        </div>

        {/* Account Card */}
        <div className="w-full max-w-2xl rounded-2xl border border-gray-200 bg-white shadow-sm">

          {/* Card Header */}
          <div className="flex items-center gap-4 border-b border-gray-100 p-6 md:p-8">

            {/* Avatar */}
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#eaf0e8] text-2xl font-semibold text-[#315c40]">
              {firstLetter}
            </div>

            <div>
              <h2 className="font-semibold text-gray-900">
                Your account
              </h2>

              <div className="mt-1 flex items-center gap-2 text-xs text-gray-500">
                <span className="h-2 w-2 rounded-full bg-green-500" />
                Signed in
              </div>
            </div>

            <div className="ml-auto">
              <ShieldCheck size={22} className="text-[#749b64]" />
            </div>
          </div>

          {/* User Details */}
          <div className="space-y-6 p-6 md:p-8">

            <div>
              <p className="mb-2 text-xs font-medium text-gray-400">
                Full name
              </p>
              <p className="text-sm font-semibold text-gray-800">
                {user.name}
              </p>
            </div>

            <div>
              <p className="mb-2 text-xs font-medium text-gray-400">
                Email address
              </p>
              <p className="text-sm font-semibold text-gray-800">
                {user.email}
              </p>
            </div>

            <div>
              <p className="mb-2 text-xs font-medium text-gray-400">
                Member since
              </p>
              <p className="text-sm font-semibold text-gray-800">
                {user.memberSince}
              </p>
            </div>

            {/* Refresh Profile */}
            <div className="border-t border-gray-100 pt-5">
              <button
                type="button"
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-gray-500 transition hover:bg-gray-50 hover:text-[#315c40]"
              >
                <RefreshCw size={14} />
                Refresh profile
              </button>
            </div>

          </div>
        </div>

        {/* Footer Text */}
        <div className="mt-12 max-w-2xl text-center">
          <p className="text-xs text-gray-400">
            The foundation is here. More possibilities come next.
          </p>
          <p className="mt-2 text-[10px] text-gray-300">
            Your Nexora account, all in one place.
          </p>
        </div>

      </main>

      {/* Bottom Footer */}
      <footer className="px-6 py-8 text-center">
        <p className="text-[10px] tracking-wide text-gray-400">
          A better shopping experience starts here.
        </p>
      </footer>

    </div>
  );
}
