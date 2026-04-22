import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import * as Lucide from "lucide-react";
import BackButton from "../components/BackButton";
import API from "../services/api";
import toast from "react-hot-toast";

const Profile = () => {
  const [user, setUser] = useState<any>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [newSkill, setNewSkill] = useState("");
  const [tempData, setTempData] = useState<any>(null);

  useEffect(() => {
    const saved = localStorage.getItem("currentUser");
    if (saved) {
      const parsed = JSON.parse(saved);
      setUser(parsed);
      setTempData(parsed); // Sync for editing
    }
  }, []);

  const addSkill = () => {
    if (newSkill && !tempData.skills.includes(newSkill)) {
      setTempData({ ...tempData, skills: [...tempData.skills, newSkill] });
      setNewSkill("");
    }
  };

  const removeSkill = (skill: string) => {
    setTempData({ ...tempData, skills: tempData.skills.filter((s: string) => s !== skill) });
  };

  const handleSave = async () => {
    try {
      const res = await API.put("/users/update", {
        email: user.email,
        bio: tempData.bio,
        skills: tempData.skills
      });
      setUser(res.data.user);
      localStorage.setItem("currentUser", JSON.stringify(res.data.user));
      setIsEditing(false);
      toast.success("BIOMETRICS UPDATED 🧬");
    } catch (err) { toast.error("Transmission Interrupted."); }
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-[#030406] pt-32 px-6 pb-20">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between mb-12"><BackButton /></div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-[#0B0E14] border border-white/5 rounded-[60px] p-12 shadow-2xl relative overflow-hidden">
          
          <div className="absolute top-0 right-0 p-8">
            <button onClick={() => isEditing ? handleSave() : setIsEditing(true)} className="bg-blue-600/10 p-3 rounded-2xl text-blue-500 hover:bg-blue-600 hover:text-white transition-all">
              {isEditing ? <Lucide.Save size={20}/> : <Lucide.Edit3 size={20}/>}
            </button>
          </div>

          <div className="w-32 h-32 bg-blue-600 rounded-[35px] flex items-center justify-center text-5xl font-black text-white shadow-2xl mx-auto md:mx-0 mb-8">
            {user.username[0].toUpperCase()}
          </div>

          <div className="space-y-10">
            {/* NAME & BIO */}
            <div className="text-center md:text-left">
              <h2 className="text-4xl font-black italic text-white mb-4 uppercase">{user.username}</h2>
              {isEditing ? (
                <textarea className="w-full bg-white/5 border border-white/10 p-6 rounded-3xl text-slate-300 h-32 focus:border-blue-500 outline-none font-medium italic"
                  value={tempData.bio} onChange={(e) => setTempData({...tempData, bio: e.target.value})} />
              ) : (
                <p className="text-gray-400 text-lg italic leading-relaxed">"{user.bio}"</p>
              )}
            </div>

            {/* SKILLS MATRIX EDITING */}
            <div className="border-t border-white/5 pt-10">
              <p className="text-[10px] font-black text-slate-600 tracking-[0.5em] mb-8 uppercase text-center md:text-left">Skill Frequency Matrix</p>
              
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                {isEditing ? (
                   <>
                    <div className="flex gap-2 w-full mb-6 max-w-sm">
                      <input className="flex-1 bg-white/5 border border-white/10 p-4 rounded-2xl text-xs uppercase font-black" 
                             placeholder="New Module..." value={newSkill} onChange={e => setNewSkill(e.target.value)} />
                      <button onClick={addSkill} className="bg-blue-600 px-6 rounded-2xl font-black text-xs hover:bg-blue-700">+</button>
                    </div>
                    {tempData.skills.map((s: string) => (
                      <span key={s} className="bg-blue-500/10 text-blue-400 border border-blue-500/30 px-5 py-2 rounded-xl text-[10px] font-black flex items-center gap-3">
                        {s.toUpperCase()} <Lucide.X onClick={() => removeSkill(s)} size={12} className="cursor-pointer hover:text-white" />
                      </span>
                    ))}
                   </>
                ) : (
                   user.skills.map((s: string) => (
                    <span key={s} className="bg-white/5 border border-white/5 px-6 py-3 rounded-2xl text-[10px] font-black text-slate-500 uppercase tracking-widest">{s}</span>
                   ))
                )}
              </div>
            </div>

            {/* SOCIAL DATA (STATIC LINKS) */}
            <div className="flex gap-4 justify-center md:justify-start pt-6 border-t border-white/5">
                <span className="text-[10px] font-black text-slate-700 uppercase flex items-center gap-2"><Lucide.Github size={14}/> Grid Linked</span>
                <span className="text-[10px] font-black text-slate-700 uppercase flex items-center gap-2"><Lucide.Linkedin size={14}/> SAT-Comm Sync</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Profile;