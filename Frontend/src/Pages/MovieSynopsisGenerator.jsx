import { Sparkles, Copy, Download, ArrowRight, Rocket, Target, FileText } from 'lucide-react'
import React, { useState } from 'react'
import axios from 'axios'
import { useAuth } from '@clerk/clerk-react';
import toast from 'react-hot-toast';
import Markdown from 'react-markdown';
import { useNavigate } from 'react-router-dom';

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

const MovieSynopsisGenerator = () => {
    const navigate = useNavigate();
    const [input, setInput] = useState('')
    const [loading, setLoading] = useState(false)
    const [content, setContent] = useState('')

    const { getToken } = useAuth()

    const onSubmitHandler = async (e) => {
        e.preventDefault();
        try {
            setLoading(true)
            const { data } = await axios.post('movie-synopsis-generator', {
                prompt: input,
                tool: "Movie Synopsis & Treatment Generator"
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

    return (
        <div className='bg-gray-50 pb-24'>

            {/* Hero Section */}
            <div className="text-center py-20 px-6">
                <span className="bg-fuchsia-50 text-fuchsia-600 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest mb-6 inline-block ring-1 ring-fuchsia-200">
                    Story Pitcher
                </span>
                <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight text-gray-900 border-none">
                    Movie Synopsis Generator
                </h1>
                <p className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">
                    Turn your movie idea, theme, and characters into a short, engaging synopsis that tells the story in a clear and exciting way for investors and audiences.
                </p>
            </div>

            {/* Form Section */}
            <div className="max-w-4xl mx-auto bg-white p-6 md:p-12 rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100">
                <form onSubmit={onSubmitHandler} className="flex flex-col gap-10">
                    <div className="flex flex-col gap-4">
                        <label className="text-lg font-bold text-gray-800">
                             Combine your theme, characters, and plot hook
                        </label>
                        <textarea
                            onChange={(e) => setInput(e.target.value)}
                            value={input}
                            className="w-full mt-1 p-6 bg-gray-50 border border-gray-200 rounded-2xl min-h-[160px] text-gray-700 focus:ring-4 focus:ring-fuchsia-50 focus:border-fuchsia-400 focus:bg-white outline-none transition-all placeholder:text-gray-400"
                            placeholder="e.g. A romantic comedy set in Mars. Two competitors must team up to save the first colony's library before it's deleted..."
                            required
                        />
                    </div>

                    <div className="text-center pt-4">
                        <button
                            disabled={loading}
                            className="w-full bg-linear-to-r from-fuchsia-500 to-rose-600 text-white px-12 py-5 rounded-2xl font-bold text-lg shadow-lg hover:shadow-2xl hover:translate-y-[-2px] transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                        >
                            {loading ? (
                                <span className='w-6 h-6 rounded-full border-3 border-white border-t-transparent animate-spin'></span>
                            ) : (
                                <>Architect Synopsis <Rocket className="w-5 h-5" /></>
                            )}
                        </button>
                    </div>
                </form>
            </div>

            {/* Result Area */}
            {content && (
                <div id="playground-result" className="max-w-4xl mx-auto mt-20 px-4 animate-in fade-in slide-in-from-bottom-10 duration-700">
                    <div className='flex items-center justify-between mb-8'>
                         <h2 className='text-2xl font-bold text-gray-900'>Final Script Pitch</h2>
                         <button 
                            type="button"
                            onClick={() => {
                                navigator.clipboard.writeText(content);
                                toast.success("Copied!");
                            }}
                            className='flex items-center gap-2 px-5 py-2.5 bg-fuchsia-50 text-fuchsia-600 rounded-xl font-bold hover:bg-fuchsia-100 transition-colors shadow-sm'
                         >
                            <Copy className='w-4 h-4' /> Copy Treatment
                         </button>
                    </div>
                    <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 ring-1 ring-black/5">
                        <div className='bg-gray-50/50 px-10 py-5 border-b border-gray-100 flex items-center justify-between'>
                             <div className='flex items-center gap-2'>
                                <Rocket className='w-4 h-4 text-fuchsia-500' />
                                <span className='text-[11px] font-black uppercase tracking-[0.2em] text-gray-400'>Marketing Proof</span>
                             </div>
                        </div>
                        <div className="p-10 md:p-14 prose max-w-none text-gray-700 leading-relaxed text-lg">
                            <Markdown>{content}</Markdown>
                        </div>
                    </div>
                </div>
            )}

            {/* Workflow Steps */}
            <div className="max-w-[1240px] mx-auto mt-40 px-6">
                <div className='flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4'>
                     <div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-3 tracking-tight border-none">Workflow Steps</h2>
                        <p className='text-gray-500 text-[17px]'>After building the synopsis, finalize the marketing details.</p>
                     </div>
                     <button type="button" onClick={()=>navigate('/ai')} className='text-fuchsia-600 font-bold hover:text-fuchsia-800 transition-colors bg-fuchsia-50 px-6 py-2.5 rounded-full text-sm'>
                        Back to Hub â†’
                     </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div onClick={()=>navigate('/ai/logline-creator')} className="p-10 bg-white rounded-4xl border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-3 transition-all cursor-pointer group">
                        <div className='w-16 h-16 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-8 group-hover:scale-110 transition-all'>
                             <Target className='w-8 h-8' />
                        </div>
                        <h3 className="text-2xl font-bold mb-4 text-gray-800">Short Logline</h3>
                        <p className="text-gray-400 leading-relaxed">
                            Turn this synopsis into a short, catchy one-sentence logline for posters.
                        </p>
                    </div>

                    <div onClick={()=>navigate('/ai/movie-theme-creator')} className="p-10 bg-white rounded-4xl border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-3 transition-all cursor-pointer group">
                        <div className='w-16 h-16 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mb-8 group-hover:scale-110 transition-all'>
                             <Sparkles className='w-8 h-8' />
                        </div>
                        <h3 className="text-2xl font-bold mb-4 text-gray-800">Movie Theme</h3>
                        <p className="text-gray-400 leading-relaxed">
                             Define the core message and universal truth behind your story.
                        </p>
                    </div>

                    <div onClick={()=>navigate('/ai/character-summary-builder')} className="p-10 bg-white rounded-4xl border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-3 transition-all cursor-pointer group">
                        <div className='w-16 h-16 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mb-8 group-hover:scale-110 transition-all'>
                             <FileText className='w-8 h-8' />
                        </div>
                        <h3 className="text-2xl font-bold mb-4 text-gray-800">Quick Cast</h3>
                        <p className="text-gray-400 leading-relaxed">
                             Summarize your key characters into quick, readable bites.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MovieSynopsisGenerator;


