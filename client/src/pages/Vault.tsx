import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
// @ts-ignore
import * as Lucide from "lucide-react"; 
import API from "../services/api";
import toast from "react-hot-toast";

const Vault = () => {
  const [projects, setProjects] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  // Form State
  const [formData, setFormData] = useState({ title: "", tags: "", github: "" });

  const fetchProjects = async () => {
    try {
      const res = await API.get("/projects");
      // Check taaki data hamesha array hi rahe
      setProjects(Array.isArray(res.data) ? res.data : []);
      setLoading(false);
    } catch (err) {
      console.error("Vault link error:", err);
      setLoading(false);
    }
  };

  useEffect(() => { fetchProjects(); }, []);

  const handleShip = async (e: React.FormEvent) => {
    e.preventDefault();
    const currentHacker = JSON.parse(localStorage.getItem("currentUser") || "{}").username || "Elite_Hacker";
    
    try {
      await API.post("/projects", { 
        ...formData, 
        author: currentHacker, 
        stars: Math.floor(Math.random() * 100) + 1 
      });
      toast.success("PROJECT UPLOADED TO GRID");
      setIsModalOpen(false);
      setFormData({ title: "", tags: "", github: "" });
      fetchProjects();
    } catch (err) {
      toast.error("Signal Lost: Cannot upload.");
    }
  };

  return (
    <div className="min-h-screen bg-[#030406] pt-32 px-6 pb-20 font-sans text-white">
      <div className="max-w-6xl mx-auto text-center lg:text-left">
        
        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between items-center mb-16 gap-8">
           <div>
              <h2 className="text-6xl font-black uppercase italic tracking-tighter text-white">
                PROJECT <span className="text-blue-500">VAULT</span>
              </h2>
              <p className="text-gray-500 font-bold uppercase tracking-widest text-[10px] mt-2">Classified GitHub Archives & Elite Experiments</p>
           </div>
           <button 
             onClick={() => setIsModalOpen(true)}
             className="bg-blue-600 px-8 py-4 rounded-2xl font-black text-xs hover:bg-blue-700 transition-all flex items-center gap-2 shadow-2xl"
           >
             <Lucide.Rocket size={18} /> SHIP NEW UNIT
           </button>
        </div>

        {/* Dynamic List Check */}
        {loading ? (
          <div className="text-center py-20 text-blue-500 font-black animate-pulse">SYNCHRONIZING REPOSITORIES...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects && projects.length > 0 ? (
              projects.map((p, i) => (
                <motion.div key={i} whileHover={{ y: -5 }} className="bg-[#0B0E14] border border-white/5 p-10 rounded-[45px] relative group text-left">
                   <div className="flex justify-between items-start mb-6">
                      <div>
                         <h3 className="text-2xl font-black uppercase group-hover:text-blue-400 transition-colors">{p.title}</h3>
                         <p className="text-[9px] font-black text-slate-600 mt-1 uppercase">AUTH: @{p.author || 'ROOT'}</p>
                      </div>
                      <div className="flex items-center gap-2 text-yellow-500 font-black">
                         <span className="text-lg">★</span> <span>{p.stars || 0}</span>
                      </div>
                   </div>
                   <a href={p.github} target="_blank" className="bg-white/5 px-6 py-2 rounded-xl text-[10px] font-black hover:bg-white/10 transition-all inline-block">SOURCE CODE</a>
                </motion.div>
              ))
            ) : (
              <div className="col-span-full py-20 text-center border-2 border-dashed border-white/5 rounded-[40px]">
                 <p className="text-slate-700 font-bold uppercase tracking-[0.4em]">Vault is Currently Empty.</p>
              </div>
            )}
          </div>
        )}

        {/* Modal Logic (Bina crash wala) */}
        <AnimatePresence>
          {isModalOpen && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-6 backdrop-blur-lg">
               <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="w-full max-w-lg bg-[#0B0E14] border border-white/10 p-10 rounded-[45px]">
                  <div className="flex justify-between items-center mb-8">
                    <h3 className="text-2xl font-black uppercase italic">Deployment Config</h3>
                    <button onClick={() => setIsModalOpen(false)} className="text-slate-600">X</button>
                  </div>
                  <form onSubmit={handleShip} className="space-y-4">
                    <input required className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl outline-none focus:border-blue-500" placeholder="PROJECT NAME" onChange={e => setFormData({...formData, title: e.target.value})} />
                    <input required className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl outline-none focus:border-blue-500" placeholder="GITHUB REPO URL" onChange={e => setFormData({...formData, github: e.target.value})} />
                    <input required className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl outline-none focus:border-blue-500" placeholder="TECH STACK (Comma Sep)" onChange={e => setFormData({...formData, tags: e.target.value})} />
                    <button type="submit" className="w-full bg-blue-600 py-4 rounded-2xl font-black text-lg mt-4 shadow-xl">LAUNCH PROJECT</button>
                  </form>
               </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
};

export default Vault;