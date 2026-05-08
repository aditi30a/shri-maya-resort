import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../lib/api.js";

export default function Login() {
  const navigate = useNavigate();
  const [isSignup, setIsSignup] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "", adminInviteCode: "" });
  const [error, setError] = useState("");

  const update = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    try {
      const path = isSignup ? "/api/auth/signup" : "/api/auth/login";
      const { data } = await api.post(path, form);
      localStorage.setItem("shri_maya_token", data.token);
      navigate("/admin");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to authenticate");
    }
  };

  return (
    <main className="grid min-h-screen place-items-center bg-royal px-4">
      <form onSubmit={submit} className="glass w-full max-w-md rounded-lg p-7">
        <Link to="/" className="font-display text-xl font-bold tracking-[0.18em]">SHRI MAYA RESORT</Link>
        <h1 className="mt-8 font-display text-3xl font-bold">{isSignup ? "Create Admin" : "Admin Login"}</h1>
        <div className="mt-6 grid gap-4">
          {isSignup && <input className="rounded-md border border-white/15 bg-white/10 px-4 py-3" name="name" placeholder="Admin name" value={form.name} onChange={update} />}
          <input className="rounded-md border border-white/15 bg-white/10 px-4 py-3" name="email" type="email" placeholder="Email" value={form.email} onChange={update} />
          <input className="rounded-md border border-white/15 bg-white/10 px-4 py-3" name="password" type="password" placeholder="Password" value={form.password} onChange={update} />
          {isSignup && <input className="rounded-md border border-white/15 bg-white/10 px-4 py-3" name="adminInviteCode" placeholder="Admin invite code" value={form.adminInviteCode} onChange={update} />}
        </div>
        {error && <p className="mt-4 text-sm text-red-200">{error}</p>}
        <button className="mt-6 w-full rounded-md bg-gold px-5 py-3 font-bold text-royal hover:bg-white">{isSignup ? "Create account" : "Login"}</button>
        <button type="button" onClick={() => setIsSignup((value) => !value)} className="mt-5 text-sm text-gold">
          {isSignup ? "Already have an admin account?" : "Need to create the first admin?"}
        </button>
      </form>
    </main>
  );
}
