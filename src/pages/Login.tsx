import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';

const Login = () => {
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Left Panel */}
      <div className="flex-1 bg-[#00161d] p-12 flex flex-col justify-between relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDuXh8pFkVwORKqMeXrcxCoThEAymMV7NasoxENwfSxxjqN94N8uLOiPBQWIM47wyw4DD1fGbHZVseOi2azA2lVwhMPX6BUdQ2tNxdMJ8Q9BMNWaHNakN6kfzNlYclhHKEsFBaRncJXVa2_C4qZMtveSH4S_NRnSD8Gy0cFJ6Xs3W4_f1GjIDCAvcEv494PrEVuJDGgmWt6_pyxT3yaquT-7k_er3vFyoOVGELEq9K4D7fhNggmFybqpsuZSag-qotxS9yQRG8Y-jA9" 
            alt="Background" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        
        <div className="relative z-10">
          <h1 className="text-primary text-xl font-black uppercase tracking-widest">Touchpoint</h1>
        </div>

        <div className="relative z-10 max-w-xl">
          <h2 className="text-white text-7xl font-extrabold tracking-tighter leading-none mb-8">
            Master the <br />
            <span className="text-primary">Narrative.</span>
          </h2>
          <div className="w-16 h-1 bg-secondary mb-8"></div>
          <p className="text-white/70 text-lg font-light leading-relaxed">
            Advanced media training for global leaders. Our curator platform provides the precision tools needed to command any stage.
          </p>
        </div>

        <div className="relative z-10 border-l-2 border-secondary pl-8 py-2">
          <p className="text-primary italic text-xl mb-2">
            "Communication is not about what you say, it's about what they hear."
          </p>
          <p className="text-white/40 text-xs font-bold uppercase tracking-widest">
            — Media Strategy Pillar
          </p>
        </div>
      </div>

      {/* Right Panel */}
      <div className="w-full md:w-[450px] bg-white p-12 flex flex-col justify-center relative">
        <div className="absolute top-12 right-12 text-surface-container-highest text-8xl font-black opacity-10 select-none">
          TP
        </div>

        <div className="max-w-sm mx-auto w-full">
          <h3 className="text-3xl font-extrabold text-on-surface mb-4">Welcome Administrator</h3>
          <p className="text-on-surface-variant text-sm mb-10">
            Please enter your credentials to access the Touchpoint Marketing dashboard.
          </p>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-2">Email Address</label>
              <input 
                type="email" 
                placeholder="name@touchpoint.media"
                className="w-full bg-surface-container border-none rounded-lg py-3 px-4 text-sm focus:ring-2 focus:ring-primary/20"
                required
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Security Key</label>
                <a href="#" className="text-secondary text-[10px] font-bold uppercase tracking-widest hover:underline">Forgot Password?</a>
              </div>
              <input 
                type="password" 
                placeholder="••••••••"
                className="w-full bg-surface-container border-none rounded-lg py-3 px-4 text-sm focus:ring-2 focus:ring-primary/20"
                required
              />
            </div>

            <div className="flex items-center gap-3">
              <input type="checkbox" id="persist" className="rounded text-primary focus:ring-primary/20" />
              <label htmlFor="persist" className="text-xs text-on-surface-variant font-medium">Maintain persistent session</label>
            </div>

            <motion.button 
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full bg-gradient-to-r from-primary to-secondary text-on-primary font-bold py-4 rounded-lg shadow-lg shadow-primary/20 uppercase tracking-widest text-xs"
            >
              Sign in to Workspace
            </motion.button>
          </form>

          <div className="mt-20 pt-8 border-t border-outline-variant/30">
            <p className="text-[10px] text-on-surface-variant/50 font-bold uppercase tracking-widest">
              ©2024 Touchpoint Marketing. All systems monitored.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
