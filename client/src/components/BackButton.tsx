import { useNavigate } from "react-router-dom";

const BackButton = () => {
  const navigate = useNavigate();
  return (
    <button 
      onClick={() => navigate("/dashboard")}
      className="bg-white/5 border border-white/10 px-4 py-2 rounded-xl text-white text-[10px] font-black uppercase hover:bg-blue-600 transition-all flex items-center gap-2"
    >
      ← Back to Terminal
    </button>
  );
};

export default BackButton;