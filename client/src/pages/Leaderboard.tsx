import React from "react";
// @ts-ignore
import * as Lucide from "lucide-react";
// Agar upar wala rasta red ho toh seedha rasta de rahe hain
import BackButton from "../components/BackButton"; 

const Leaderboard = () => {
  return (
    <div className="min-h-screen bg-[#030406] text-white pt-28 px-10">
      <div className="max-w-4xl mx-auto">
        <div className="mb-12"><BackButton /></div>
        <h2 className="text-6xl font-black uppercase italic italic text-yellow-500 mb-10 text-center">Hall of Fame</h2>
        <div className="space-y-4">
           {[1, 2, 3].map(i => (
             <div key={i} className="bg-white/5 border border-white/5 p-8 rounded-[40px] flex justify-between items-center group hover:border-blue-500/50 transition-all shadow-2xl">
               <span className="text-3xl font-black text-slate-800 italic">#0{i}</span>
               <h4 className="text-2xl font-black text-white group-hover:text-blue-500 transition-colors">NODE_HACKER_0{i}</h4>
               <span className="text-blue-400 font-bold">2.5K XP</span>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;