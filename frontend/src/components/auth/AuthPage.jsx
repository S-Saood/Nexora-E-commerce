
import AuthBrandPanel from "./AuthBrandPanel.jsx";
import AuthForm from "./AuthForm.jsx";

export default function AuthPage({user, setUser}) {

  



  return (
    <div className="h-screen overflow-hidden bg-[#f5f8f3]">

      <main className="mx-auto h-full max-w-7xl p-3 md:p-5">
        <div className="grid h-full min-h-0 overflow-hidden rounded-3xl bg-white shadow-2xl shadow-gray-300/50 lg:grid-cols-2">

          {/* Left Panel */}
          <div className="hidden min-h-0 overflow-y-auto lg:block">
            <AuthBrandPanel />
          </div>

          {/* Right Panel */}
          <div className="min-h-0 overflow-y-auto">
            <AuthForm
            user={user}
            setUser={setUser}
          />
          </div>

        </div>
      </main>

    </div>
  );
}
