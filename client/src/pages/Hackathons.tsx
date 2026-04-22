import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import * as Lucide from "lucide-react";
import API from "../services/api";

const Hackathons = () => {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    API.get("/hackathons").then(res => setData(res.data)).catch(() => {});
  }, []);

  return (
    <div className="min-h-screen pt-32 px-6 pb-20">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-6xl font-black italic uppercase tracking-tighter mb-16">Active Missions<span className="cursor-blink h-8"></span></h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
           {data.map((h, i) => (
             <motion.div 
               key={h._id} whileHover={{ x: 10 }}
               className="bg-[#0B0E14] border border-white/5 flex flex-col md:flex-row overflow-hidden rounded-[40px] shadow-2xl transition-all hover:border-blue-500/20"
             >
                {/* Random Cinematic Dev Photo per Mission */}
                <div className="w-full md:w-48 h-48 md:h-auto bg-slate-900 overflow-hidden relative">
                   <img src={`https://source.unsplash.com/800x600/?coding,tech,hackathon&sig=${i}`} alt="Mission" className="w-full h-full object-cover brightness-75" />
                   <div className="absolute inset-0 bg-blue-600/10"></div>
                </div>

                <div className="flex-1 p-8">
                   <span className="text-[9px] font-black text-blue-500 tracking-[0.3em] uppercase">Deployment Sequence</span>
                   <h3 className="text-3xl font-black italic uppercase text-white mt-1">{h.title}</h3>
                   <p className="text-slate-500 text-sm mt-3 mb-6 line-clamp-2 leading-relaxed italic">"{h.description}"</p>
                   <button className="bg-white text-black px-6 py-2 rounded-xl font-black text-[10px] hover:bg-blue-600 hover:text-white transition-all">START SYNCING</button>
                </div>
             </motion.div>
           ))}
        </div>
      </div>
    </div>
  );
};
export default Hackathons;