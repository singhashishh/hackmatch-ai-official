import React from "react";
// @ts-ignore
import * as Lucide from "lucide-react";
import BackButton from "../components/BackButton";

const Chat = () => {
  return (
    <div className="min-h-screen bg-[#030406] text-white pt-28 px-10">
      <div className="max-w-5xl mx-auto flex flex-col h-[75vh] bg-[#0B0E14] border border-white/5 rounded-[50px] overflow-hidden shadow-2xl">
        
        {/* Header */}
        <div className="p-8 border-b border-white/5 flex justify-between items-center bg-white/[0.02]">
          <div className="flex items-center gap-6">
            <BackButton />
            <h3 className="text-xl font-black italic uppercase tracking-widest">Global Grid Comms</h3>
          </div>
          <div className="flex items-center gap-2 text-green-500 font-bold text-[10px]">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-ping"></div> ENCRYPTED
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 p-10 flex flex-col items-center justify-center opacity-20">
          <Lucide.ShieldCheck size={80} strokeWidth={1} />
          <p className="mt-4 font-black uppercase tracking-[0.4em]">Establishing Secure Link...</p>
        </div>

        {/* Input Field - FIXED LOGIC */}
        <div className="p-8 border-t border-white/5 bg-white/[0.01]">
          <div className="bg-white/5 border border-white/10 p-3 rounded-3xl flex items-center gap-4 group hover:border-blue-500/50 transition-all">
            <input 
              placeholder="Broadcast a recruitment signal..." 
              className="flex-1 bg-transparent px-6 text-white outline-none font-medium" 
            />
            <button className="bg-blue-600 text-white p-4 rounded-2xl hover:scale-105 active:scale-95 transition-all">
              <Lucide.Send size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chat;