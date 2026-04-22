import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";
import toast from "react-hot-toast";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await API.post("/login", form);
      if (res.status === 200) {
        // ASLI FIX: Clear purana data first
        localStorage.clear();
        
        // Save New Session Data
        localStorage.setItem("currentUser", JSON.stringify(res.data.user));
        localStorage.setItem("userEmail", res.data.user.email);
        
        toast.success(`Identity Verified: Welcome ${res.data.user.username}`);
        navigate("/dashboard"); // Redirect to portal
      }
    } catch (err: any) {
      const msg = err.response?.data?.message || "Grid Connection Lost";
      toast.error(msg);
    }
  };

  return (
    <div className="min-h-screen bg-[#030406] flex items-center justify-center p-6 font-sans">
      <form onSubmit={handleLogin} className="bg-[#0B0E14] border border-white/5 p-12 rounded-[50px] w-full max-w-[420px] shadow-2xl relative">
        <h2 className="text-4xl font-black italic uppercase text-white mb-2 tracking-tighter">Sync <span className="text-blue-500">ID.</span></h2>
        <p className="text-slate-600 text-[10px] font-black uppercase tracking-[0.4em] mb-10 text-center">Biometric Lock: Enabled</p>
        
        <input required type="email" placeholder="EMAIL" className="w-full bg-white/5 border border-white/10 p-5 rounded-2xl mb-4 text-white outline-none focus:border-blue-500 transition-all font-bold text-sm" 
          onChange={e => setForm({...form, email: e.target.value})} />
        
        <input required type="password" placeholder="PASSWORD" className="w-full bg-white/5 border border-white/10 p-5 rounded-2xl mb-8 text-white outline-none focus:border-blue-500 transition-all font-bold text-sm" 
          onChange={e => setForm({...form, password: e.target.value})} />
        
        <button type="submit" className="w-full py-5 bg-blue-600 rounded-3xl font-black text-sm uppercase shadow-xl hover:bg-blue-700 active:scale-95 transition-all">
          Authorize Transmission
        </button>

        <p className="mt-8 text-center text-xs text-gray-500 font-bold uppercase tracking-widest">
          New User? <Link to="/signup" className="text-white hover:text-blue-400 transition-colors ml-2">Get Your Key</Link>
        </p>
      </form>
    </div>
  );
};

export default Login;