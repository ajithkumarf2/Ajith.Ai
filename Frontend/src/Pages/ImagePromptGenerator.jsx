import { Sparkles, Copy, Download, ArrowRight, ImagePlus, ImageIcon, ImagePlay, BrainCog, BrainCircuit, PaintBucket, Camera, Brush, Layout, Palette } from 'lucide-react'
import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { useAuth } from '@clerk/clerk-react';
import toast from 'react-hot-toast';
import Markdown from 'react-markdown';
import { useNavigate, useLocation } from 'react-router-dom';

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

const ImagePromptGenerator = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const tool = queryParams.get('tool') || 'art_prompts';

    const [input, setInput] = useState('')
    const [loading, setLoading] = useState(false)
    const [content, setContent] = useState('')

    const { getToken } = useAuth()

    const toolConfig = {
        print_prompts: { title: 'Print Design Prompts', icon: Layout, color: 'blue', shadow: 'shadow-blue-100', desc: 'Generate high-resolution merchandise and print-on-demand prompts.' },
        coloring_book: { title: 'Coloring Book Prompts', icon: PaintBucket, color: 'gray', shadow: 'shadow-gray-200', desc: 'Detailed line-art prompts for custom coloring book creations.' },
        headshot_prompts: { title: 'Professional Headshots', icon: Camera, color: 'indigo', shadow: 'shadow-indigo-100', desc: 'Hyper-realistic prompts for corporate and social media portraits.' },
        book_cover_prompts: { title: 'Book Cover Prompts', icon: Brush, color: 'orange', shadow: 'shadow-orange-100', desc: 'Conceptual prompts for best-selling book cover designs.' },
        whiteboard_prompts: { title: 'Whiteboard Visuals', icon: ImageIcon, color: 'cyan', shadow: 'shadow-cyan-100', desc: 'Simple, iconic visual prompts for presentations and explainer videos.' },
        portrait_prompts: { title: 'Realistic Portraits', icon: ImagePlay, color: 'rose', shadow: 'shadow-rose-100', desc: 'Deeply detailed prompts for stunning, lifelike human and animal portraits.' },
        logo_prompts: { title: 'Logo Design Ideas', icon: BrainCog, color: 'emerald', shadow: 'shadow-emerald-100', desc: 'Minimalist and impactful prompts for modern brand identities.' },
        art_prompts: { title: 'AI Art Explorer', icon: BrainCircuit, color: 'purple', shadow: 'shadow-purple-100', desc: 'Boundless creative prompts for surreal and experimental AI art.' }
    }

    const config = toolConfig[tool] || toolConfig.art_prompts;

    const onSubmitHandler = async (e) => {
        e.preventDefault();
        try {
            setLoading(true)
            const { data } = await axios.post('/api/ai/writing-assistant', {
                prompt: input,
                tool: `image_prompt_${tool}`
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
    }, [tool]);

    return (
        <div className='bg-gray-50 pb-24'>

            {/* Visual Hero Section */}
            <div className="relative h-[480px] overflow-hidden flex items-center justify-center text-center px-6">
                 <div className="absolute inset-0 bg-linear-to-b from-gray-900 via-gray-900 to-gray-50 opacity-95"></div>
                 <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
                 
                 <div className="relative z-10 max-w-3xl animate-in fade-in zoom-in-95 duration-1000">
                    <div className={`w-20 h-20 rounded-3xl bg-linear-to-br from-${config.color}-500 to-${config.color}-700 mx-auto flex items-center justify-center mb-8 shadow-2xl shadow-${config.color}-500/40 transform -rotate-6`}>
                        <config.icon className="w-10 h-10 text-white" />
                    </div>
                    <h1 className="text-5xl md:text-6xl font-bold mb-6 text-white tracking-tight border-none">
                        {config.title}
                    </h1>
                    <p className="text-gray-300 text-xl md:text-2xl leading-relaxed">
                        {config.desc}
                    </p>
                 </div>
            </div>

            {/* Interaction Hub */}
            <div className={`max-w-5xl mx-auto -mt-32 relative z-20 bg-white p-8 md:p-14 rounded-[3rem] shadow-2xl border border-white/20 ring-1 ring-black/5`}>
                <form onSubmit={onSubmitHandler} className="grid grid-cols-1 md:grid-cols-12 gap-12">
                    <div className="md:col-span-8 flex flex-col gap-6">
                        <div className="flex flex-col gap-3">
                            <label className="text-xl font-bold text-gray-900 flex items-center gap-2">
                                 Describe your vision:
                            </label>
                            <textarea
                                onChange={(e) => setInput(e.target.value)}
                                value={input}
                                className={`w-full p-8 bg-gray-50 border border-gray-100 rounded-[2rem] min-h-[240px] text-gray-800 text-lg focus:ring-8 focus:ring-${config.color}-50 focus:border-${config.color}-300 focus:bg-white outline-none transition-all placeholder:text-gray-400 font-medium`}
                                placeholder="e.g. A futuristic cyberpunk city with neon lights and flying cars, cinematic lighting, 8k..."
                                required
                            />
                        </div>
                    </div>

                    <div className="md:col-span-4 flex flex-col gap-8 justify-center border-l border-gray-100 md:pl-12">
                        <div className='p-6 bg-gray-50 rounded-3xl border border-gray-100'>
                            <h3 className='font-bold text-gray-900 mb-2'>AI Optimization</h3>
                            <p className='text-sm text-gray-500'>We'll automatically add professional styles, lighting, and technical keywords to your prompt.</p>
                        </div>
                        
                        <button
                            disabled={loading}
                            className={`w-full bg-linear-to-r from-${config.color}-600 to-${config.color}-700 text-white px-10 py-6 rounded-2xl font-black text-lg shadow-xl shadow-${config.color}-200 hover:shadow-2xl hover:translate-y-[-4px] transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-3`}
                        >
                            {loading ? (
                                <span className='w-6 h-6 rounded-full border-3 border-white border-t-transparent animate-spin'></span>
                            ) : (
                                <>Craft Masterpiece <Sparkles className="w-5 h-5" /></>
                            )}
                        </button>
                    </div>
                </form>
            </div>

            {/* Result Area */}
            {content && (
                <div id="playground-result" className="max-w-5xl mx-auto mt-32 px-4 animate-in fade-in slide-in-from-bottom-12 duration-1000">
                    <div className='flex items-center justify-between mb-10'>
                         <div>
                            <h2 className='text-3xl font-bold text-gray-900 mb-1'>Optimized Prompts</h2>
                            <p className='text-gray-500'>Copy these and paste into Midjourney, DALL-E, or Stable Diffusion.</p>
                         </div>
                         <button 
                            type="button"
                            onClick={() => {
                                navigator.clipboard.writeText(content);
                                toast.success("Copied!");
                            }}
                            className={`flex items-center gap-3 px-8 py-4 bg-${config.color}-50 text-${config.color}-700 rounded-2xl font-black hover:bg-${config.color}-100 transition-all shadow-sm active:scale-95`}
                         >
                            <Copy className='w-5 h-5' /> Copy All
                         </button>
                    </div>
                    <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-gray-100 ring-1 ring-black/5">
                        <div className={`bg-linear-to-r from-${config.color}-50 to-white px-12 py-6 border-b border-gray-100 flex items-center justify-between`}>
                             <div className='flex items-center gap-3'>
                                <Palette className={`w-5 h-5 text-${config.color}-500`} />
                                <span className='text-xs font-black uppercase tracking-[0.3em] text-gray-400'>Prompt blueprint</span>
                             </div>
                        </div>
                        <div className="p-12 md:p-20 prose max-w-none text-gray-800 leading-[2] text-xl font-medium">
                            <Markdown>{content}</Markdown>
                        </div>
                    </div>
                </div>
            )}

            {/* Multi-Tool Switcher */}
            <div className="max-w-[1400px] mx-auto mt-48 px-8">
                <div className='flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6'>
                     <div>
                        <h2 className="text-4xl font-black text-gray-900 mb-4 tracking-tighter border-none uppercase">Visual Intelligence Modules</h2>
                        <p className='text-gray-500 text-xl font-medium'>Switch between specialized prompt engines for different creative needs.</p>
                     </div>
                     <button type="button" onClick={()=>navigate('/ai')} className='text-gray-800 font-black hover:text-white hover:bg-gray-900 transition-all bg-white border border-gray-200 px-8 py-3.5 rounded-2xl text-sm shadow-sm'>
                        Back to Library →
                     </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {Object.entries(toolConfig).map(([key, item]) => (
                        <div 
                            key={key} 
                            onClick={()=>navigate(`/ai/image-prompts?tool=${key}`)} 
                            className={`p-10 bg-white rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-4 transition-all cursor-pointer group relative overflow-hidden ${tool === key ? 'ring-4 ring-gray-900' : ''}`}
                        >
                            <div className={`absolute top-0 right-0 w-32 h-32 bg-${item.color}-50 rounded-full -mr-16 -mt-16 opacity-0 group-hover:opacity-100 transition-opacity`}></div>
                            <div className={`w-14 h-14 rounded-2xl bg-gray-50 text-gray-400 mb-8 flex items-center justify-center group-hover:bg-${item.color}-500 group-hover:text-white transition-all shadow-inner`}>
                                <item.icon size={28} />
                            </div>
                            <h3 className="text-xl font-black mb-3 text-gray-900 group-hover:text-gray-800 transition-colors">{item.title}</h3>
                            <p className="text-gray-400 text-sm leading-relaxed font-medium">
                                Professional prompts for {item.title.toLowerCase()}.
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ImagePromptGenerator;
