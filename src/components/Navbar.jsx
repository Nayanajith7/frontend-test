import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  function logout() {
    localStorage.removeItem("isLoggedIn");
    navigate("/");
  }

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">
            Admin Dashboard
          </h1>
          <p className="text-sm text-slate-400">
            User CRUD Management System
          </p>
        </div>

        <button
          onClick={logout}
          className="rounded-xl bg-red-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-red-900/30 transition hover:bg-red-600"
        >
          Logout
        </button>
      </div>
    </header>
  );
}