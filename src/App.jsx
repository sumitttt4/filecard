import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useSpring, useTransform } from 'framer-motion';
import { ShoppingBag, ArrowDownLeft, Coffee, Tv, Smartphone, Moon, Sun, ArrowUpRight } from 'lucide-react';

// --- Assets & Helpers ---

const leatherTexture = `data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.05'/%3E%3C/svg%3E`;

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
};

// Initial cards data matching the video (Green, Purple, Yellow)
const allCardsData = [
  {
    id: 1,
    scheme: 'Visa',
    balance: 7054.00,
    color: 'bg-[#86EFAC]', // Green
    textColor: 'text-emerald-900',
    logo: 'VISA'
  },
  {
    id: 2,
    scheme: 'Mastercard',
    balance: 24000.60,
    color: 'bg-[#A855F7]', // Purple
    textColor: 'text-white',
    logo: 'MASTER'
  },
  {
    id: 3,
    scheme: 'Visa',
    balance: 36000.07,
    color: 'bg-[#FCD34D]', // Yellow
    textColor: 'text-yellow-900',
    logo: 'VISA'
  },
];

// Mock Transactions Data
const transactions = [
  { id: 1, title: 'Apple Store', date: 'Today, 10:24 AM', amount: -1299.00, icon: ShoppingBag },
  { id: 2, title: 'Freelance Project', date: 'Yesterday, 4:00 PM', amount: 850.00, icon: ArrowDownLeft },
  { id: 3, title: 'Starbucks', date: 'Yesterday, 8:15 AM', amount: -5.40, icon: Coffee },
  { id: 4, title: 'Netflix Subscription', date: 'Oct 24, 2025', amount: -15.99, icon: Tv },
  { id: 5, title: 'Mobile Re-charge', date: 'Oct 22, 2025', amount: -25.00, icon: Smartphone },
];

const App = () => {
  const [cards, setCards] = useState([]);
  const [isDarkMode, setIsDarkMode] = useState(false); // Default to Light Mode
  
  // Sequence the card entrance on mount
  useEffect(() => {
    setCards([]);
    const timeouts = allCardsData.map((card, index) => {
        return setTimeout(() => {
            setCards(prev => [...prev, card]);
        }, (index + 1) * 900); // Slowed down from 600 to 900ms per card
    });
    return () => timeouts.forEach(clearTimeout);
  }, []);

  const totalBalance = cards.reduce((acc, card) => acc + card.balance, 0);

  // Dynamic Theme Classes
  const bgClass = isDarkMode ? "bg-[#09090b]" : "bg-[#F3F4F6]";
  const textPrimary = isDarkMode ? "text-white" : "text-gray-900";
  const textSecondary = isDarkMode ? "text-zinc-500" : "text-gray-500";
  
  // Wallet Container 
  const containerBg = isDarkMode ? "bg-[#18181b] border-zinc-800" : "bg-gray-200/50 border-white/60";
  const containerShadow = isDarkMode ? "shadow-[0_0_50px_-12px_rgba(0,0,0,0.8)]" : "shadow-inner";
  
  // Transactions
  const transactionBg = isDarkMode ? "bg-[#18181b] border-zinc-800" : "bg-white/80 border-white/60";
  const transactionText = isDarkMode ? "text-zinc-200" : "text-gray-800";
  const iconBg = isDarkMode ? "bg-zinc-800 text-zinc-400 border-zinc-700" : "bg-gray-50 text-gray-500 border-gray-100";

  return (
    <div className={`min-h-screen w-full ${bgClass} transition-colors duration-500 flex flex-col items-center justify-center font-sans relative overflow-y-auto py-12`}>
      
      {/* Theme Switch Toggle */}
      <div className="absolute top-6 right-6">
        <div 
            onClick={() => setIsDarkMode(!isDarkMode)}
            className={`w-16 h-9 rounded-full p-1 cursor-pointer transition-colors duration-300 flex items-center ${isDarkMode ? 'bg-zinc-800 border border-zinc-700' : 'bg-gray-200 border border-gray-300'}`}
        >
            <motion.div 
                layout
                className="w-7 h-7 bg-white rounded-full shadow-md flex items-center justify-center text-xs"
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                style={{ 
                    marginLeft: isDarkMode ? 'auto' : '0' 
                }}
            >
                {isDarkMode ? <Moon size={14} className="text-zinc-800 fill-zinc-800" /> : <Sun size={14} className="text-amber-500 fill-amber-500" />}
            </motion.div>
        </div>
      </div>

      {/* Header Area */}
      <div className="text-center mb-12 relative z-50">
        <h1 className={`text-3xl font-bold ${textPrimary} mb-6 transition-colors duration-300 tracking-tight`}>
          Add all your cards & <br/> make seamless payments
        </h1>
        
        <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`group flex items-center justify-center gap-2 mx-auto px-6 py-3 rounded-full font-semibold text-sm transition-all shadow-xl ${
                isDarkMode 
                ? 'bg-white text-black hover:bg-zinc-200 shadow-white/5' 
                : 'bg-black text-white hover:bg-gray-800 shadow-black/20'
            }`}
        >
            <span>Get Started</span>
            <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </motion.button>
      </div>

      {/* Main Wallet Component */}
      <div className={`relative w-[380px] h-[440px] ${containerBg} ${containerShadow} rounded-[50px] border flex flex-col items-center justify-end overflow-visible p-4 mb-8 transition-all duration-500`}>
        
        {/* Card Container */}
        <div className="absolute inset-0 flex items-end justify-center pb-[100px] z-0 overflow-hidden rounded-[40px]">
             <AnimatePresence>
                {cards.map((card, index) => {
                    const yOffset = -55 * index; 
                    const scale = 1 - (index * 0.05); 
                    const zIndex = 10 - index; 

                    return (
                        <Card 
                            key={card.id}
                            data={card}
                            yOffset={yOffset}
                            zIndex={zIndex}
                            scale={scale}
                        />
                    );
                })}
             </AnimatePresence>
        </div>

        {/* The White Leather Wallet Pocket - Matched to Image */}
        <div 
            className="relative z-50 w-[320px] h-[260px] bg-[#FFFFFF] rounded-[40px] flex flex-col items-center justify-center overflow-hidden"
            style={{
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(0,0,0,0.02)'
            }}
        >
             {/* Leather Texture */}
             <div 
                className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none"
                style={{ backgroundImage: `url("${leatherTexture}")`, filter: 'contrast(1.2)' }}
            ></div>

            {/* Realistic Stitching - Inset dashed border */}
            <div className="absolute top-4 left-4 right-4 bottom-4 border-[2px] border-dashed border-gray-300/80 rounded-[32px] pointer-events-none z-10"></div>
            
            {/* Wallet Face Content */}
            <div className="relative z-20 text-center flex flex-col items-center justify-between h-full py-10">
                
                <div className="flex flex-col items-center">
                    <p className="text-[#9CA3AF] text-[11px] font-bold uppercase tracking-[0.15em] mb-3">Wallet Balance</p>
                    <AnimatedNumber value={totalBalance} />
                </div>
                
                {/* Sensor Detail matching the image */}
                <div className="mt-auto opacity-50">
                    <div className="w-12 h-12 rounded-full border border-gray-100 flex items-center justify-center bg-gray-50/50 shadow-inner">
                         <div className="w-3 h-3 rounded-full border-[1.5px] border-gray-300"></div>
                    </div>
                </div>
            </div>
        </div>

        {/* Ambient Floor Shadow */}
        <div className={`absolute -bottom-12 w-[240px] h-[50px] blur-3xl rounded-[100%] z-0 pointer-events-none transition-colors duration-500 ${isDarkMode ? 'bg-black/80' : 'bg-black/10'}`}></div>
      </div>

      {/* Transactions Section */}
      <div className="w-[380px] px-2">
        <div className="flex items-center justify-between mb-4 px-2">
            <h3 className={`font-bold text-lg ${textPrimary} transition-colors`}>Recent Transactions</h3>
            <button className={`text-xs font-semibold hover:underline ${isDarkMode ? 'text-zinc-400 hover:text-white' : 'text-gray-500 hover:text-black'}`}>View All</button>
        </div>
        
        <div className="space-y-3">
            {transactions.map((t, i) => (
                <motion.div 
                    key={t.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.5 + (i * 0.1) }} 
                    className={`group ${transactionBg} backdrop-blur-md p-4 rounded-[20px] border shadow-sm flex items-center justify-between hover:scale-[1.02] hover:shadow-md transition-all duration-300`}
                >
                    <div className="flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-full ${iconBg} border flex items-center justify-center transition-colors`}>
                            <t.icon size={18} />
                        </div>
                        <div>
                            <p className={`font-bold text-sm ${transactionText}`}>{t.title}</p>
                            <p className={`text-xs ${textSecondary} font-medium`}>{t.date}</p>
                        </div>
                    </div>
                    
                    <span className={`font-bold text-sm ${t.amount > 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                        {t.amount > 0 ? '+' : ''}{formatCurrency(t.amount)}
                    </span>
                </motion.div>
            ))}
        </div>
      </div>

    </div>
  );
};

const Card = ({ data, yOffset, zIndex, scale }) => {
  return (
    <motion.div
      layout
      initial={{ y: -600, opacity: 0, scale: 0.9 }} // Start higher for longer drop
      animate={{ 
        y: yOffset, 
        opacity: 1, 
        scale: scale 
      }}
      transition={{ 
        type: "spring",
        stiffness: 80, // Lower stiffness = slower/softer
        damping: 18,   // Higher damping = less bounce/slower settle
        mass: 1.5      // Heavier mass = slower movement
      }}
      className={`absolute w-[280px] h-[170px] ${data.color} rounded-2xl shadow-xl border-t border-white/20 overflow-hidden flex flex-col`}
      style={{ 
        zIndex,
        bottom: 140, 
        transformOrigin: "bottom center"
      }}
    >
      {/* Card Strip Content */}
      <div className={`h-14 w-full px-5 flex items-center justify-between ${data.textColor}`}>
         {/* Logo Left */}
         <div className="font-bold italic text-sm tracking-tighter">
            {data.logo === 'MASTER' ? (
                <div className="flex -space-x-1.5">
                    <div className="w-5 h-5 rounded-full bg-red-500/90 mix-blend-multiply"></div>
                    <div className="w-5 h-5 rounded-full bg-orange-400/90 mix-blend-multiply"></div>
                </div>
            ) : (
                "VISA"
            )}
         </div>
         
         {/* Balance Right */}
         <div className="font-mono text-sm font-bold opacity-90 tracking-wide">
            {formatCurrency(data.balance)}
         </div>
      </div>
    </motion.div>
  );
};

const AnimatedNumber = ({ value }) => {
  // Slower spring for the balance counter to match the slow cards
  const spring = useSpring(0, { mass: 1, stiffness: 50, damping: 20 });
  const display = useTransform(spring, (current) => formatCurrency(current));

  useEffect(() => {
    spring.set(value);
  }, [value, spring]);

  return <motion.h2 className="text-4xl font-[800] text-[#111827] tracking-tight">{display}</motion.h2>;
};

export default App;
