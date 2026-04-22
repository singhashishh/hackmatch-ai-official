import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import * as Lucide from "lucide-react";

const Dashboard = () => {
  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const item = {
    hidden: { scale: 0.8, opacity: 0 },
    show: { scale: 1, opacity: 1 }
  };

  return (
    <div className="min-h-screen pt-32 px-6 pb-20">
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} className="mb-20">
          <p className="text-blue-500 font-bold tracking-[0.6em] text-[10px] uppercase mb-4 animate-pulse">Core Connection: Stable</p>
          <h1 className="text-8xl font-black italic uppercase tracking-tighter">GRID <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-indigo-600">CENTRAL</span></h1>
        </motion.div>

        <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
           <DashCard to="/hackathons" title="MISSIONS" icon={Lucide.Trophy} color="blue" variants={item} />
           <DashCard to="/discover" title="SQUAD-UP" icon={Lucide.Users} color="purple" variants={item} />
           <DashCard to="/chat" title="MESSAGES" icon={Lucide.MessageSquare} color="green" variants={item} />
           <DashCard to="/vault" title="THE VAULT" icon={Lucide.Lock} color="pink" variants={item} />
           <DashCard to="/leaderboard" title="GLOBAL RANK" icon={Lucide.Zap} color="yellow" variants={item} />
           <DashCard to="/profile" title="IDENTITY" icon={Lucide.ShieldCheck} color="cyan" variants={item} />
        </motion.div>
      </div>
    </div>
  );
};

const DashCard = ({ to, title, icon: Icon, color, variants }: any) => {
  return (
    <motion.div variants={variants} whileHover={{ y: -10, rotateZ: 1 }}>
       <Link to={to} className="group">
          <div className="bg-[#0B0E14] border border-white/5 p-12 rounded-[50px] relative overflow-hidden transition-all group-hover:border-white/20">
             {/* Neon Hover Effect */}
             <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-0 group-hover:opacity-100 transition-all"></div>
             
             <Icon size={32} className={`mb-6 text-${color}-500 group-hover:scale-125 transition-transform duration-500`} />
             <h3 className="text-2xl font-black italic uppercase group-hover:text-white transition-colors">{title}</h3>
             <p className="text-[9px] text-gray-600 font-bold uppercase tracking-[0.3em] mt-3">Link Synchronized</p>
             
             <Lucide.ArrowUpRight size={20} className="absolute bottom-10 right-10 opacity-0 group-hover:opacity-50 transition-all text-white" />
          </div>
       </Link>
    </motion.div>
  );
}

export default Dashboard;