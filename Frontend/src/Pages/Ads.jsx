import { Sparkles, Copy, Download, ArrowRight, Music, Linkedin, Twitter, Search, Target, MessageSquare } from 'lucide-react'
import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { useAuth } from '@clerk/clerk-react';
import toast from 'react-hot-toast';
import Markdown from 'react-markdown';
import { useNavigate, useLocation } from 'react-router-dom';

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

const Ads = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const platform = queryParams.get('platform') || 'General';

    const [input, setInput] = useState('')
    const [loading, setLoading] = useState(false)
    const [content, setContent] = useState('')

    const { getToken } = useAuth()

    const platformConfig = {
        TikTok: { icon: Music, color: 'black', shadow: 'shadow-gray-200' },
        LinkedIn: { icon: Linkedin, color: 'blue', shadow: 'shadow-blue-100' },
        Twitter: { icon: Twitter, color: 'sky', shadow: 'shadow-sky-100' },
        Google: { icon: Search, color: 'red', shadow: 'shadow-red-50' },
        Research: { icon: Target, color: 'purple', shadow: 'shadow-purple-50' },
        General: { icon: Sparkles, color: 'indigo', shadow: 'shadow-indigo-50' }
    }

    const config = platformConfig[platform] || platformConfig.General;

    const onSubmitHandler = async (e) => {
        e.preventDefault();
        try {
            setLoading(true)
            const { data } = await axios.post('/api/ai/ads', {
                prompt: input,
                platform: platform
            }, {
                headers: { Authorization: `Bearer ${await getToken()}` }
            })

            if (data.success) {
                setContent(data.content)
                setTimeout(() => {
                    document.getElementById('playground-result')?.scrollIntoView({ behavior: 'smooth' });
                }, 100);
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.message)
        }
        setLoading(false)
    }

    useEffect(() => {
        setContent('');
        setInput('');
    }, [platform]);

    return (
        <div className='bg-gray-50 pb-24'>

            {/* Hero Section */}
            <div className="text-center py-20 px-6">
                <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight text-gray-900 border-none flex items-center justify-center gap-4">
                     <config.icon className={`w-12 h-12 text-${config.color}-500`} />
                     {platform} Ad Expert
                </h1>
                <p className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">
                    Generate high-converting ad copy and strategic targeting suggestions designed for the {platform} algorithm.
                </p>
            </div>

            {/* Form Section */}
            <div className={`max-w-4xl mx-auto bg-white p-6 md:p-12 rounded-3xl shadow-xl ${config.shadow} border border-gray-100`}>
                <form onSubmit={onSubmitHandler} className="flex flex-col gap-10">
                    <div className="flex flex-col gap-4">
                        <label className="text-lg font-bold text-gray-800">
                             Product or Service Details:
                        </label>
                        <textarea
                            onChange={(e) => setInput(e.target.value)}
                            value={input}
                            className={`w-full mt-1 p-6 bg-gray-50 border border-gray-200 rounded-2xl min-h-[160px] text-gray-700 focus:ring-4 focus:ring-${config.color}-50 focus:border-${config.color}-400 focus:bg-white outline-none transition-all placeholder:text-gray-400`}
                            placeholder={`e.g. New eco-friendly travel mug, 50% off summer sale, Brand awareness for a local gym...`}
                            required
                        />
                    </div>

                    <div className="text-center pt-4">
                        <button
                            disabled={loading}
                            className={`w-full bg-linear-to-r from-${config.color}-600 to-${config.color}-700 text-white px-12 py-5 rounded-2xl font-bold text-lg shadow-lg hover:shadow-2xl hover:translate-y-[-2px] transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-3`}
                        >
                            {loading ? (
                                <span className='w-6 h-6 rounded-full border-3 border-white border-t-transparent animate-spin'></span>
                            ) : (
                                <>Generate {platform} Strategy <ArrowRight className="w-5 h-5" /></>
                            )}
                        </button>
                    </div>
                </form>
            </div>

            {/* Result Area */}
            {content && (
                <div id="playground-result" className="max-w-4xl mx-auto mt-20 px-4 animate-in fade-in slide-in-from-bottom-10 duration-700">
                    <div className='flex items-center justify-between mb-8'>
                         <h2 className='text-2xl font-bold text-gray-900'>Ad Engine Output</h2>
                         <button 
                            type="button"
                            onClick={() => {
                                navigator.clipboard.writeText(content);
                                toast.success("Copied!");
                            }}
                            className={`flex items-center gap-2 px-5 py-2.5 bg-${config.color}-50 text-${config.color}-600 rounded-xl font-bold hover:bg-${config.color}-100 transition-colors shadow-sm`}
                         >
                            <Copy className='w-4 h-4' /> Copy Strategy
                         </button>
                    </div>
                    <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 ring-1 ring-black/5">
                        <div className='bg-gray-50/50 px-10 py-5 border-b border-gray-100 flex items-center justify-between'>
                             <div className='flex items-center gap-2'>
                                <Target className={`w-4 h-4 text-${config.color}-500`} />
                                <span className='text-[11px] font-black uppercase tracking-[0.2em] text-gray-400'>Intelligence output</span>
                             </div>
                        </div>
                        <div className="p-10 md:p-14 prose max-w-none text-gray-700 leading-relaxed text-lg">
                            <Markdown>{content}</Markdown>
                        </div>
                    </div>
                </div>
            )}

            {/* Platform Selector */}
            <div className="max-w-[1240px] mx-auto mt-40 px-6">
                <div className='flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4'>
                     <div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-3 tracking-tight border-none">Switch Platforms</h2>
                        <p className='text-gray-500 text-[17px]'>Tailor your ad strategy for different social networks.</p>
                     </div>
                     <button type="button" onClick={()=>navigate('/ai')} className='text-gray-600 font-bold hover:text-gray-800 transition-colors bg-gray-50 px-6 py-2.5 rounded-full text-sm'>
                        Back to Hub →
                     </button>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                    {['TikTok', 'LinkedIn', 'Twitter', 'Google', 'Research'].map((p) => (
                        <div 
                            key={p} 
                            onClick={()=>navigate(`/ai/ads?platform=${p}`)} 
                            className={`p-6 bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all cursor-pointer group text-center ${platform === p ? 'ring-2 ring-blue-500' : ''}`}
                        >
                            <div className={`w-12 h-12 rounded-xl mx-auto flex items-center justify-center mb-4 transition-all bg-gray-50 text-gray-400 group-hover:bg-blue-50 group-hover:text-blue-600`}>
                                {p === 'TikTok' && <Music size={24} />}
                                {p === 'LinkedIn' && <Linkedin size={24} />}
                                {p === 'Twitter' && <Twitter size={24} />}
                                {p === 'Google' && <Search size={24} />}
                                {p === 'Research' && <Target size={24} />}
                            </div>
                            <span className="font-bold text-gray-700">{p}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Ads;
