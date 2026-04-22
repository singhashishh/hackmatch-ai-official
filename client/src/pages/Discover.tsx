import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import * as Lucide from "lucide-react";
import API from "../services/api";
import toast from "react-hot-toast";

const Discover = () => {
  const [hackers, setHackers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [targetHacker, setTargetHacker] = useState<any>(null);
  const [pitch, setPitch] = useState({ project: "", message: "" });

  const currentEmail = localStorage.getItem("userEmail") || "";
  const currentHackerName = JSON.parse(localStorage.getItem("currentUser") || "{}").username || "Elite_Hacker";

  useEffect(() => {
    API.get("/users").then(res => {
      setHackers(res.data.filter((h: any) => h.email !== currentEmail));
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [currentEmail]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await API.post("/proposals", {
        sender: currentHackerName,
        senderEmail: currentEmail,
        receiverEmail: targetHacker.email,
        projectTitle: pitch.project,
        message: pitch.message
      });
      toast.success("MESSAGE TRANSMITTED 🛰️");
      setIsModalOpen(false);
      setPitch({ project: "", message: "" });
    } catch (err) {
      toast.error("Transmission Error.");
    }
  };

  return (
    <div className="min-h-screen pt-32 px-6 pb-20">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-6xl font-black uppercase italic text-white mb-16 tracking-tighter text-center">Squad Hub</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {hackers.map((h) => (
            <div key={h._id} className="bg-[#0B0E14] border border-white/5 p-10 rounded-[45px] shadow-2xl relative group transition-all hover:border-blue-500/30">
               <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-3xl font-black shadow-lg">{h.username[0]}</div>
                  <div>
                    <h3 className="text-xl font-bold uppercase tracking-tight text-white">{h.username}</h3>
                    <p className="text-[10px] font-black text-blue-500 tracking-widest uppercase">Grid Hacker</p>
                  </div>
               </div>
               <p className="text-gray-500 text-sm mb-10 leading-relaxed">"{h.bio}"</p>
               
               {/* RENAMED BUTTON */}
               <button 
                 onClick={() => { setTargetHacker(h); setIsModalOpen(true); }}
                 className="w-full py-4 bg-white text-black font-black text-[11px] rounded-2xl hover:bg-blue-600 hover:text-white transition-all uppercase flex items-center justify-center gap-2 tracking-widest"
               >
                 <Lucide.MessageSquare size={16} fill="currentColor" /> MESSAGE
               </button>
            </div>
          ))}
        </div>

        {/* --- MESSAGE PITCH MODAL --- */}
        <AnimatePresence>
          {isModalOpen && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 z-50 bg-[#030406]/95 backdrop-blur-xl flex items-center justify-center p-6">
              <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} className="bg-[#0B0E14] border border-white/10 w-full max-w-lg p-12 rounded-[50px] shadow-3xl">
                 <div className="flex justify-between items-start mb-8">
                    <h3 className="text-3xl font-black italic uppercase leading-none">Signal To <br/> <span className="text-blue-500">@{targetHacker?.username.toUpperCase()}</span></h3>
                    <button onClick={() => setIsModalOpen(false)} className="bg-white/5 p-3 rounded-full text-slate-500 hover:text-white transition-all">✕</button>
                 </div>
                 <form onSubmit={handleSendMessage} className="space-y-4">
                    <input required className="w-full bg-white/5 border border-white/10 p-5 rounded-2xl outline-none focus:border-blue-500 text-white font-bold" 
                           placeholder="PROJECT NAME" onChange={e => setPitch({...pitch, project: e.target.value})} />
                    <textarea required className="w-full bg-white/5 border border-white/10 p-5 rounded-3xl outline-none focus:border-blue-500 text-slate-300 h-32 resize-none" 
                           placeholder="Type your message and convince them..." onChange={e => setPitch({...pitch, message: e.target.value})} />
                    <button type="submit" className="w-full py-5 bg-blue-600 text-white font-black rounded-3xl shadow-lg shadow-blue-500/20 uppercase tracking-tighter">
                       SEND MESSAGE
                    </button>
                 </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
export default Discover;