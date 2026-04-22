import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

// Importing Everything
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Hackathons from "./pages/Hackathons";
import Discover from "./pages/Discover";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Chat from "./pages/Chat";
import Vault from "./pages/Vault";
import Leaderboard from "./pages/Leaderboard";

const AnimatedRoutes = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageWrapper><Login /></PageWrapper>} />
        <Route path="/signup" element={<PageWrapper><Signup /></PageWrapper>} />
        <Route path="/dashboard" element={<PageWrapper><Dashboard /></PageWrapper>} />
        <Route path="/hackathons" element={<PageWrapper><Hackathons /></PageWrapper>} />
        <Route path="/discover" element={<PageWrapper><Discover /></PageWrapper>} />
        <Route path="/profile" element={<PageWrapper><Profile /></PageWrapper>} />
        <Route path="/chat" element={<PageWrapper><Chat /></PageWrapper>} />
        <Route path="/vault" element={<PageWrapper><Vault /></PageWrapper>} />
        <Route path="/leaderboard" element={<PageWrapper><Leaderboard /></PageWrapper>} />
      </Routes>
    </AnimatePresence>
  );
};

const PageWrapper = ({ children }: any) => (
  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.4 }}>
    {children}
  </motion.div>
);

function App() {
  return (
    <Router>
      <div className="min-h-screen relative overflow-hidden selection:bg-blue-500/40">
        <div className="moving-grid" />
        <div className="blur-glow top-0 left-[-5%] bg-blue-600" />
        <div className="blur-glow bottom-0 right-[-5%] bg-purple-600" />
        
        <Navbar />
        <AnimatedRoutes />
      </div>
    </Router>
  );
}
export default App;