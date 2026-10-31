import React, { useState, useEffect } from 'react';
import { FaFacebookF, FaTelegramPlane, FaTiktok, FaYoutube, FaFacebookMessenger } from 'react-icons/fa';
import { HiCheckBadge } from 'react-icons/hi2';
import { FiArrowUpRight, FiShare2, FiCheck, FiSun, FiMoon } from 'react-icons/fi';

const BioLink = () => {
    // Dark mode state with localStorage persistence
    const [isDark, setIsDark] = useState(() => {
        const saved = localStorage.getItem('theme');
        return saved ? saved === 'dark' : true; // Default to Dark mode
    });
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    }, [isDark]);

    const links = [
        { 
            icon: FaFacebookF, 
            url: 'https://www.facebook.com/share/19Dxt3n3Et/?mibextid=wwXIfr', 
            label: 'Facebook Profile', 
            sublabel: 'គណនីផ្ទាល់ខ្លួន',
            color: '#1877F2' 
        },
        { 
            icon: FaFacebookF, 
            url: 'https://www.facebook.com/share/1YyeUFWjMm/?mibextid=wwXIfr', 
            label: 'Facebook Page', 
            sublabel: 'ទំព័រផ្លូវការ',
            color: '#1877F2' 
        },
        { 
            icon: FaTiktok, 
            url: 'https://www.tiktok.com/@yatlav?_r=1&_t=ZS-96bAiO7SWGW', 
            label: 'TikTok', 
            sublabel: '@yatlav',
            color: isDark ? '#ffffff' : '#000000' 
        },
        { 
            icon: FaYoutube, 
            url: 'https://youtube.com/@yatlav-official?si=VC098F26NTfzUkj3', 
            label: 'YouTube Channel', 
            sublabel: 'វីដេអូចែករំលែក',
            color: '#FF0000' 
        },
        { 
            icon: FaTelegramPlane, 
            url: 'https://t.me/yatlavofficial', 
            label: 'Telegram Channel', 
            sublabel: 'ឆានែលផ្លូវការ',
            color: '#229ED9' 
        },
        { 
            icon: FaFacebookMessenger, 
            url: 'https://www.messenger.com/channel/100076318384407', 
            label: 'Messenger Channel', 
            sublabel: 'ឆានែលដំណឹង & ការចែករំលែក',
            color: '#0084FF' 
        },
    ];

    const handleShare = async () => {
        if (navigator.share) {
            try {
                await navigator.share({
                    title: 'Yat Lav - Official Bio Links',
                    url: window.location.href,
                });
            } catch {
                // Cancelled
            }
        } else {
            await navigator.clipboard.writeText(window.location.href);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    return (
        <div className={`min-h-screen flex justify-center items-center p-4 sm:p-6 transition-colors duration-500 ${
            isDark 
                ? 'bg-neutral-950 text-white selection:bg-sky-500/30' 
                : 'bg-slate-100 text-zinc-900 selection:bg-sky-500 selection:text-white'
        }`}>
            {/* Ambient Background Glows */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
                <div className={`absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[140px] transition-all duration-700 ${
                    isDark ? 'bg-sky-600/20' : 'bg-sky-300/35'
                }`} />
                <div className={`absolute bottom-1/4 left-1/2 -translate-x-1/2 translate-y-1/2 w-[500px] h-[500px] rounded-full blur-[130px] transition-all duration-700 ${
                    isDark ? 'bg-purple-600/15' : 'bg-blue-200/40'
                }`} />
            </div>

            {/* Main Container */}
            <div className={`relative w-full max-w-md rounded-[2.5rem] p-6 sm:p-9 flex flex-col items-center backdrop-blur-2xl transition-all duration-500 animate-slide-up ${
                isDark 
                    ? 'bg-zinc-950/85 border border-white/[0.08] shadow-[0_20px_60px_rgba(0,0,0,0.85)]' 
                    : 'bg-white/85 border border-black/[0.06] shadow-[0_20px_50px_rgba(0,0,0,0.08)]'
            }`}>
                
                {/* Header Controls (Theme Toggle & Share Button) */}
                <div className="w-full flex items-center justify-between mb-1">
                    {/* Dark/Light Mode Switcher */}
                    <button
                        onClick={() => setIsDark(!isDark)}
                        className={`p-2.5 rounded-full border transition-all duration-300 active:scale-90 cursor-pointer ${
                            isDark 
                                ? 'bg-white/[0.05] hover:bg-white/[0.1] border-white/10 text-amber-400 hover:text-amber-300 shadow-sm' 
                                : 'bg-black/[0.04] hover:bg-black/[0.08] border-black/10 text-zinc-700 hover:text-black shadow-sm'
                        }`}
                        title={isDark ? "ប្តូរទៅ Light Mode" : "ប្តូរទៅ Dark Mode"}
                        aria-label="Toggle theme"
                    >
                        {isDark ? <FiSun size={17} className="transition-transform hover:rotate-45" /> : <FiMoon size={17} className="transition-transform hover:-rotate-12" />}
                    </button>

                    {/* Share Button */}
                    <button
                        onClick={handleShare}
                        className={`p-2.5 rounded-full border transition-all duration-300 active:scale-90 cursor-pointer ${
                            isDark 
                                ? 'bg-white/[0.05] hover:bg-white/[0.1] border-white/10 text-zinc-300 hover:text-white shadow-sm' 
                                : 'bg-black/[0.04] hover:bg-black/[0.08] border-black/10 text-zinc-600 hover:text-black shadow-sm'
                        }`}
                        title="Share Profile"
                        aria-label="Share"
                    >
                        {copied ? <FiCheck className="text-emerald-500" size={17} /> : <FiShare2 size={17} />}
                    </button>
                </div>

                {/* ===== ULTRA-COOL FUTURISTIC TECH PROFILE AVATAR ===== */}
                <div className="relative my-4 flex justify-center items-center group cursor-pointer">
                    
                    {/* 1. Neon Radial Ambient Glow (Breathing Pulse) */}
                    <div className={`absolute w-48 h-48 sm:w-56 sm:h-56 rounded-full blur-2xl animate-pulse-glow transition-all duration-700 pointer-events-none ${
                        isDark ? 'bg-gradient-to-tr from-cyan-500/40 via-sky-500/30 to-purple-600/30' : 'bg-gradient-to-tr from-sky-400/35 via-blue-400/25 to-indigo-400/25'
                    }`} />

                    {/* 2. Outer Orbital Tech Ring (Dashed with rotation) */}
                    <div className="absolute w-44 h-44 sm:w-48 sm:h-48 rounded-full border-2 border-dashed border-sky-400/35 animate-spin-slow pointer-events-none group-hover:border-sky-400/70 transition-colors">
                        {/* Glowing Satellite Dot on the Orbit */}
                        <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-sky-400 rounded-full shadow-[0_0_12px_#38bdf8]" />
                        <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2 h-2 bg-indigo-400 rounded-full shadow-[0_0_8px_#818cf8]" />
                    </div>

                    {/* 3. Middle Reverse Rotating Tech Ring (Dotted & Clean) */}
                    <div className="absolute w-38 h-38 sm:w-42 sm:h-42 rounded-full border border-dotted border-indigo-400/40 animate-spin-reverse pointer-events-none group-hover:border-indigo-400/80 transition-colors" />

                    {/* 4. Electric Neon Spinning Gradient Ring */}
                    <div className="relative w-32 h-32 sm:w-36 sm:h-36 rounded-full p-[3px] overflow-hidden shadow-2xl transition-transform duration-500 group-hover:scale-105">
                        {/* Spinning Conic Gradient */}
                        <div className="absolute inset-[-100%] bg-[conic-gradient(from_0deg,#38bdf8,#818cf8,#ec4899,#06b6d4,#38bdf8)] animate-spin-fast group-hover:[animation-duration:2s]" />

                        {/* Avatar Image Frame (Mask) */}
                        <div className={`relative w-full h-full rounded-full overflow-hidden p-1 transition-colors ${
                            isDark ? 'bg-zinc-950' : 'bg-white'
                        }`}>
                            <img
                                src="/laov.jpg"
                                alt="Yat Lav"
                                className="w-full h-full rounded-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
                            />
                        </div>
                    </div>

                    {/* 5. Live Active Status Badge (Bottom Right) */}
                    <div 
                        className={`absolute bottom-0 right-2 sm:right-3 px-2 py-0.5 rounded-full flex items-center gap-1.5 border shadow-lg backdrop-blur-md transition-all duration-300 group-hover:scale-110 ${
                            isDark 
                                ? 'bg-zinc-900/90 border-white/10 text-emerald-400' 
                                : 'bg-white/95 border-emerald-200 text-emerald-600'
                        }`}
                        title="Online"
                    >
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                        </span>
                        <span className="text-[10px] font-bold tracking-wider uppercase">Active</span>
                    </div>

                </div>

                {/* Name & Verification */}
                <div className="flex items-center justify-center gap-1.5 mb-1 animate-slide-up" style={{ animationDelay: '100ms' }}>
                    <h1 className={`text-2xl sm:text-3xl font-bold tracking-tight text-center transition-colors ${
                        isDark ? 'text-white' : 'text-zinc-900'
                    }`}>
                        YAT LAV
                    </h1>
                    <HiCheckBadge className="text-sky-500 text-xl animate-pulse" title="Official Account" />
                </div>

                {/* Subtitle Badge */}
                <div className="mb-3 animate-slide-up" style={{ animationDelay: '150ms' }}>
                    <span className={`inline-flex items-center px-3 py-0.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors ${
                        isDark 
                            ? 'bg-sky-500/10 text-sky-400 border border-sky-500/20' 
                            : 'bg-sky-50 text-sky-700 border border-sky-200'
                    }`}>
                        Official Profile
                    </span>
                </div>

                {/* Bio Description */}
                <p className={`text-center text-sm sm:text-base leading-relaxed max-w-xs mx-auto mb-7 font-normal transition-colors animate-slide-up ${
                    isDark ? 'text-zinc-300' : 'text-zinc-600'
                }`} style={{ animationDelay: '200ms' }}>
                    សូមចម្រើនពរ និងស្វាគមន៍មកកាន់បណ្ដាញផ្សព្វផ្សាយផ្លូវការ
                </p>

                {/* Social Media Link Buttons with Staggered Entrance Animation */}
                <div className="w-full space-y-3">
                    {links.map((link, index) => (
                        <a
                            key={index}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ animationDelay: `${index * 70 + 250}ms` }}
                            className={`group relative overflow-hidden w-full flex items-center justify-between px-5 py-3.5 rounded-full border transition-all duration-300 hover:-translate-y-1 active:translate-y-0 active:scale-[0.99] animate-slide-up ${
                                isDark 
                                    ? 'bg-white/[0.04] hover:bg-white/[0.09] border-white/[0.08] hover:border-sky-500/40 text-white shadow-sm hover:shadow-lg hover:shadow-sky-500/10' 
                                    : 'bg-white/90 hover:bg-white border-zinc-200/90 hover:border-sky-500/50 text-zinc-900 shadow-sm hover:shadow-md hover:shadow-sky-500/5'
                            }`}
                        >
                            {/* Subtle Light-Sheen Sweep Animation on Hover */}
                            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none" />

                            {/* Left: Icon & Title */}
                            <div className="flex items-center gap-3.5 min-w-0 relative z-10">
                                <div 
                                    className={`w-10 h-10 rounded-full flex items-center justify-center border transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 shrink-0 ${
                                        isDark 
                                            ? 'bg-white/[0.06] border-white/[0.06] group-hover:bg-white/[0.12]' 
                                            : 'bg-slate-100 border-slate-200 group-hover:bg-slate-50'
                                    }`}
                                >
                                    <link.icon size={19} style={{ color: link.color }} />
                                </div>
                                <div className="text-left truncate">
                                    <div className={`font-semibold text-sm sm:text-base transition-colors truncate ${
                                        isDark ? 'text-zinc-100 group-hover:text-white' : 'text-zinc-800 group-hover:text-black'
                                    }`}>
                                        {link.label}
                                    </div>
                                    <div className={`text-xs transition-colors truncate font-light ${
                                        isDark ? 'text-zinc-400 group-hover:text-zinc-300' : 'text-zinc-500 group-hover:text-zinc-700'
                                    }`}>
                                        {link.sublabel}
                                    </div>
                                </div>
                            </div>

                            {/* Right: Sleek Arrow */}
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 shrink-0 relative z-10 ${
                                isDark ? 'text-zinc-500 group-hover:text-sky-400' : 'text-zinc-400 group-hover:text-sky-600'
                            }`}>
                                <FiArrowUpRight size={19} />
                            </div>
                        </a>
                    ))}
                </div>

                {/* Copied Toast Alert */}
                {copied && (
                    <div className={`mt-4 px-3.5 py-1.5 rounded-full text-xs font-medium border animate-slide-up ${
                        isDark 
                            ? 'bg-white/10 text-emerald-400 border-white/10' 
                            : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    }`}>
                        ✓ បានចម្លងតំណភ្ជាប់ (Link copied)
                    </div>
                )}

                {/* Minimal Footer */}
                <footer className={`mt-8 text-center text-xs font-light tracking-wider transition-colors ${
                    isDark ? 'text-zinc-500' : 'text-zinc-400'
                }`}>
                    © {new Date().getFullYear()} Yat Lav • All rights reserved
                </footer>

            </div>
        </div>
    );
};

export default BioLink;
