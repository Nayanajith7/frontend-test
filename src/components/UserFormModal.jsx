import { useEffect, useState } from "react";

export default function UserFormModal({ isOpen, onClose, onSubmit, editUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (editUser) {
      setEmail(editUser.email || "");
      setPassword(editUser.password || "");
    } else {
      setEmail("");
      setPassword("");
    }
  }, [editUser]);

  if (!isOpen) return null;

  function handleSubmit(e) {
    e.preventDefault();
    onSubmit({ email, password });
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-slate-900 p-6 shadow-2xl">
        <h2 className="text-2xl font-bold text-white">
          {editUser ? "Edit User" : "Add New User"}
        </h2>
        <p className="mt-1 text-sm text-slate-400">
          {editUser
            ? "Update the selected user details"
            : "Create a new user account"}
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">
              Email
            </label>
            <input
              type="email"
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-slate-800 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">
              Password
            </label>
            <input
              type="text"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-slate-800 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-blue-500"
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              className="flex-1 rounded-2xl bg-gradient-to-r from-blue-500 to-cyan-500 py-3 font-semibold text-white transition hover:from-blue-600 hover:to-cyan-600"
            >
              {editUser ? "Update User" : "Create User"}
            </button>

            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-2xl bg-slate-700 py-3 font-semibold text-white transition hover:bg-slate-600"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}