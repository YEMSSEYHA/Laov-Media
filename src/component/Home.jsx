import React from 'react';
import { FaFacebook, FaTelegram, FaTiktok, FaYoutube } from 'react-icons/fa';

const BioLink = () => {
    const links = [
        { icon: FaFacebook, url: 'https://www.facebook.com/share/19Dxt3n3Et/?mibextid=wwXIfr', label: 'Facebook', color: '#1877F2' },
        { icon: FaFacebook, url: 'https://www.facebook.com/share/1YyeUFWjMm/?mibextid=wwXIfr', label: 'Page', color: '#1877F2' },
        { icon: FaTiktok, url: 'https://www.tiktok.com/@yatlav?_r=1&_t=ZS-96bAiO7SWGW', label: 'TikTok', color: '#ff0050' },
        { icon: FaYoutube, url: 'https://youtube.com/@yatlav-official?si=VC098F26NTfzUkj3', label: 'YouTube', color: '#FF0000' },
        { icon: FaTelegram, url: 'https://t.me/yatlavofficial', label: 'Telegram', color: '#0875a1' },
    ];

    return (
        <div className="min-h-screen bg-black flex justify-center items-center p-4">

            <div
                className="relative w-full max-w-sm border border-gray-800 rounded-2xl p-6 flex flex-col items-center overflow-hidden"
            >
                {/* ស្រទាប់ Background ព្រិល */}
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat blur-xs scale-110"
                    style={{ backgroundImage: "url('/Laov1.jpg')" }}
                />

                {/* ស្រទាប់ Overlay ខ្មៅ (ជួយឱ្យអក្សរច្បាស់) */}
                <div className="absolute inset-0 bg-black/70" />

                {/* Content របស់អ្នកនៅទីនេះ (ត្រូវមាន relative z-10) */}
                <div className=" z-10 w-full  ">
                    {/* Profile Picture with Tech Rings */}
                    <div className="relative w-55 h-55 sm:w-65 sm:h-65 flex justify-center items-center mb-8 pl-20">
                        {/* Outer Halftone Tech Rings */}
                        <div className="absolute w-56 h-56 sm:w-55 sm:h-55 rounded-full border-3 border-dashed border-sky-400/50 animate-[spin_60s_linear_infinite]"></div>
                        <div className="absolute w-48 h-48 sm:w-48 sm:h-48 rounded-full border border-sky-300 animate-[spin_30s_linear_infinite_reverse]"></div>
                        {/* Radial Glowing Background behind Avatar */}
                        <div className="absolute w-40 h-40 sm:w-42 sm:h-42 bg-gradient-to-rfrom-cyan-400 to-blue-500 rounded-full blur-lg"></div>

                        {/* Avatar Container */}
                        <div className="relative w-32 h-32 sm:w-42 sm:h-42 rounded-full  p-1 bg-gradient-to-trfrom-cyan-400 via-blue-400 to-indigo-500 shadow-xl shadow-cyan-500/10">
                            <div className="w-full h-full rounded-full overflow-hidden border-2 border-blue-500/50 bg-slate-100 ">
                                {/* ប្តូរ src ទៅជា Link រូបភាពពិតប្រាកដរបស់អ្នក */}
                                <img
                                    src="/laov.jpg"
                                    alt="Loav"
                                    className="w-full h-full object-cover object-center"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Name & Title */}
                    <h1 className="text-white text-2xl font-bold mb-2 text-center">YAT LAV</h1>
                    <p className="text-gray-400 text-center font-Kh Baphnom Moul5 mb-8">សូមចម្រើនពរមកកាន់ប្រព័ន្ធផ្សព្វផ្សាយ</p>

                    {/* Link Buttons */}
                    <div className="w-full space-y-4">
                        {links.map((link, index) => (
                            <a
                                key={index}
                                href={link.url} // កែត្រង់នេះ
                                target="_blank" // បន្ថែមនេះ
                                rel="noopener noreferrer" // បន្ថែមនេះដើម្បីសុវត្ថិភាព
                                className="w-full flex items-center gap-4 bg-gray-800/50 hover:bg-zinc-700 text-white py-4 px-6 rounded-xl transition duration-300"
                            >
                                <link.icon size={24} style={{ color: link.color }} />
                                <span className="font-medium">{link.label}</span>
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </div >
    );
};

export default BioLink;

