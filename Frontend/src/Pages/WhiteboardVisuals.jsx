import { Sparkles, Copy, Download, ArrowRight, ImageIcon } from 'lucide-react'
import React, { useState } from 'react'
import axios from 'axios'
import { useAuth } from '@clerk/clerk-react';
import toast from 'react-hot-toast';
import Markdown from 'react-markdown';
import { useNavigate } from 'react-router-dom';

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

const WhiteboardVisuals = () => {
    const navigate = useNavigate();
    const [input, setInput] = useState('')
    const [loading, setLoading] = useState(false)
    const [content, setContent] = useState('')

    const { getToken } = useAuth()

    const onSubmitHandler = async (e) => {
        e.preventDefault();
        try {
            setLoading(true)
            const { data } = await axios.post('/api/ai/writing-assistant', {
                prompt: input,
                tool: 'image_prompt_whiteboard_prompts'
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
            <div className="relative h-[400px] overflow-hidden flex items-center justify-center text-center px-6 bg-cyan-900 leading-none">
                 <div className="relative z-10 max-w-3xl">
                    <div className="w-16 h-16 rounded-2xl bg-cyan-500 mx-auto flex items-center justify-center mb-6 shadow-xl shadow-cyan-500/20">
                        <ImageIcon className="w-8 h-8 text-white" />
                    </div>
                    <h1 className="text-4xl md:text-6xl font-black mb-4 text-white tracking-tight border-none">
                        Whiteboard Visuals
                    </h1>
                    <p className="text-cyan-100 text-lg md:text-xl font-medium">
                        Simple, iconic, and clear visual prompts optimized for explainer videos and presentations.
                    </p>
                 </div>
            </div>

            <div className="max-w-4xl mx-auto -mt-16 relative z-30 bg-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl border border-gray-100 leading-none">
                <form onSubmit={onSubmitHandler} className="flex flex-col gap-8">
                    <div className="flex flex-col gap-4 leading-none">
                        <label className="text-lg font-black text-gray-900 uppercase tracking-widest leading-none">
                             Explainer Scene:
                        </label>
                        <textarea
                            onChange={(e) => setInput(e.target.value)}
                            value={input}
                            className="w-full p-6 bg-gray-50 border border-gray-100 rounded-3xl min-h-[180px] text-gray-800 text-lg focus:ring-8 focus:ring-cyan-50 focus:border-cyan-400 outline-none transition-all placeholder:text-gray-400 font-medium"
                            placeholder="e.g. A character juggling multiple cloud icons to represent cloud management, simple lines, vector style..."
                            required
                        />
                    </div>

                    <button
                        disabled={loading}
                        className="w-full bg-cyan-600 text-white px-10 py-6 rounded-2xl font-black text-lg shadow-xl shadow-cyan-100 hover:shadow-2xl hover:translate-y-[-4px] transition-all flex items-center justify-center gap-3 active:scale-95 disabled:opacity-50"
                    >
                        {loading ? <span className='w-6 h-6 rounded-full border-3 border-white border-t-transparent animate-spin'></span> : <>Generate Visual Prompt <ArrowRight className="w-5 h-5" /></>}
                    </button>
                </form>
            </div>

            {content && (
                <div id="playground-result" className="max-w-4xl mx-auto mt-24 px-4 animate-in fade-in slide-in-from-bottom-10 duration-700">
                    <div className='flex items-center justify-between mb-8'>
                         <h2 className='text-2xl font-black text-gray-900 uppercase tracking-widest'>Visual Metaphor</h2>
                         <button 
                            onClick={() => { navigator.clipboard.writeText(content); toast.success("Copied!"); }}
                            className='flex items-center gap-2 px-6 py-3 bg-cyan-50 text-cyan-600 rounded-xl font-black text-sm hover:bg-cyan-100 transition-all'
                         >
                            <Copy className='w-4 h-4' /> Copy
                         </button>
                    </div>
                    <div className="bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-gray-100">
                        <div className="p-10 md:p-14 prose max-w-none text-gray-800 leading-relaxed text-lg font-medium">
                            <Markdown>{content}</Markdown>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default WhiteboardVisuals;
