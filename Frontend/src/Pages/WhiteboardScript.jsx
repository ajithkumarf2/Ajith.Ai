import { Sparkles, Copy, Download, ArrowRight, Droplet } from 'lucide-react'
import React, { useState } from 'react'
import axios from 'axios'
import { useAuth } from '@clerk/clerk-react';
import toast from 'react-hot-toast';
import Markdown from 'react-markdown';
import { useNavigate } from 'react-router-dom';

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

const WhiteboardScript = () => {
    const navigate = useNavigate();
    const [input, setInput] = useState('')
    const [loading, setLoading] = useState(false)
    const [content, setContent] = useState('')

    const { getToken } = useAuth()

    const onSubmitHandler = async (e) => {
        e.preventDefault();
        try {
            setLoading(true)
            const { data } = await axios.post('whiteboard-animation-script', {
                prompt: input,
                tool: 'whiteboard_script'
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
            <div className="text-center py-20 px-6">
                <div className="w-16 h-16 rounded-2xl bg-sky-50 text-sky-600 mx-auto flex items-center justify-center mb-6 shadow-sm">
                    <Droplet className="w-8 h-8" />
                </div>
                <h1 className="text-4xl md:text-5xl font-black mb-6 tracking-tight text-gray-900 border-none">
                    Whiteboard Animation Script
                </h1>
                <p className="text-gray-500 max-w-2xl mx-auto text-lg leading-relaxed font-medium">
                    Detailed scripts with visual and speech cues optimized for whiteboard, explainer, or hand-drawn animation styles.
                </p>
            </div>

            <div className="max-w-4xl mx-auto bg-white p-8 md:p-14 rounded-[3rem] shadow-xl border border-gray-100 leading-none">
                <form onSubmit={onSubmitHandler} className="flex flex-col gap-10">
                    <div className="flex flex-col gap-4 leading-none">
                        <label className="text-xl font-bold text-gray-800">
                             Video Concept & Narrative:
                        </label>
                        <textarea
                            onChange={(e) => setInput(e.target.value)}
                            value={input}
                            className="w-full mt-1 p-8 bg-gray-50 border border-gray-100 rounded-4xl min-h-[200px] text-gray-700 text-lg focus:ring-8 focus:ring-sky-50 focus:border-sky-400 outline-none transition-all placeholder:text-gray-400 font-medium"
                            placeholder="e.g. Explaining how photosynthesis works for 5th graders using simple analogies and visual cues..."
                            required
                        />
                    </div>

                    <button
                        disabled={loading}
                        className="w-full bg-sky-600 text-white px-12 py-6 rounded-2xl font-black text-xl shadow-lg hover:shadow-2xl hover:translate-y-[-2px] transition-all flex items-center justify-center gap-3 active:scale-95 disabled:opacity-50"
                    >
                        {loading ? <span className='w-6 h-6 rounded-full border-3 border-white border-t-transparent animate-spin'></span> : <>Generate Animation Script <ArrowRight className="w-6 h-6" /></>}
                    </button>
                </form>
            </div>

            {content && (
                <div id="playground-result" className="max-w-4xl mx-auto mt-24 px-4 animate-in fade-in slide-in-from-bottom-10 duration-700">
                    <div className='flex items-center justify-between mb-8'>
                         <h2 className='text-3xl font-black text-gray-900'>Storyboard Script</h2>
                         <button 
                            onClick={() => { navigator.clipboard.writeText(content); toast.success("Copied!"); }}
                            className='flex items-center gap-2 px-6 py-3 bg-sky-50 text-sky-600 rounded-xl font-black text-sm hover:bg-sky-100 transition-all shadow-sm'
                         >
                            <Copy className='w-4 h-4' /> Copy Script
                         </button>
                    </div>
                    <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-gray-100">
                        <div className="p-12 md:p-20 prose max-w-none text-gray-800 leading-loose text-xl font-medium">
                            <Markdown>{content}</Markdown>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default WhiteboardScript;

