import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";
import toast from "react-hot-toast";

const Signup = () => {
  const [form, setForm] = useState({ username: "", email: "", password: "", skills: "" });
  const navigate = useNavigate();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await API.post("/signup", form);
      toast.success("Account Created 🛰️");
      navigate("/"); // Redirect to Login
    } catch (err: any) {
      toast.error("Registration failed.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-[#030406] pt-24">
      <form onSubmit={handleSignup} className="bg-[#0B0E14] border border-white/10 p-12 rounded-[50px] w-[450px] shadow-2xl relative z-20">
        <h2 className="text-3xl font-black italic uppercase text-white mb-8 text-center tracking-tighter">Initialize ID</h2>
        <div className="space-y-4">
          <input required type="text" placeholder="HACKER NAME" className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl text-white outline-none" onChange={e => setForm({...form, username: e.target.value})} />
          <input required type="email" placeholder="EMAIL" className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl text-white outline-none" onChange={e => setForm({...form, email: e.target.value})} />
          <input required type="password" placeholder="KEY" className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl text-white outline-none" onChange={e => setForm({...form, password: e.target.value})} />
          <input required type="text" placeholder="SKILLS (comma separated)" className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl text-white outline-none" onChange={e => setForm({...form, skills: e.target.value})} />
          <button type="submit" className="w-full py-4 bg-blue-600 rounded-2xl font-black shadow-lg">CREATE IDENTITY</button>
        </div>
        <p className="mt-6 text-center text-xs text-gray-500 font-bold uppercase tracking-widest">In the grid already? <Link to="/" className="text-white ml-2">Login</Link></p>
      </form>
    </div>
  );
};
export default Signup;