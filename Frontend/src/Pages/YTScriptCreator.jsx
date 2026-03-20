import { Sparkles, Copy, Download, ArrowRight, PenTool } from 'lucide-react'
import React, { useState } from 'react'
import axios from 'axios'
import { useAuth } from '@clerk/clerk-react';
import toast from 'react-hot-toast';
import Markdown from 'react-markdown';

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

const YTScriptCreator = () => {
    const [input, setInput] = useState('')
    const [loading, setLoading] = useState(false)
    const [content, setContent] = useState('')
    const { getToken } = useAuth()

    const onSubmitHandler = async (e) => {
        e.preventDefault();
        try {
            setLoading(true)
            const { data } = await axios.post('/api/ai/generate-yt-quick-script', {
                prompt: input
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
        } catch (error) { toast.error(error.message) }
        setLoading(false)
    }

    return (
        <div className='bg-gray-50 pb-24'>
            <div className="text-center py-20 px-6">
                <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight text-gray-900 border-none">
                    Youtube Script Creator
                </h1>
                <p className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">
                    Fast, high-retention scripting. 
                    Get a professional script optimized for audience engagement and structural flow.
                </p>
            </div>

            <div className="max-w-4xl mx-auto bg-white p-6 md:p-12 rounded-3xl shadow-xl border border-gray-100">
                <form onSubmit={onSubmitHandler} className="flex flex-col gap-10">
                    <div className="flex flex-col gap-4">
                        <label className="text-lg font-bold text-gray-800">Video Topic or Brief</label>
                        <textarea
                            onChange={(e) => setInput(e.target.value)}
                            value={input}
                            className="w-full mt-1 p-6 bg-gray-50 border border-gray-200 rounded-2xl min-h-[140px] text-gray-700 focus:ring-4 focus:ring-orange-50 focus:border-orange-400 outline-none transition-all placeholder:text-gray-400"
                            placeholder="e.g. A 5-minute video on the best budget cameras for beginners..."
                            required
                        />
                    </div>
                    <div className="text-center pt-4">
                        <button disabled={loading} className="w-full bg-linear-to-r from-orange-500 to-amber-600 text-white px-12 py-5 rounded-2xl font-bold text-lg shadow-lg hover:shadow-2xl transition-all flex items-center justify-center gap-3">
                            {loading ? <span className='w-6 h-6 rounded-full border-3 border-white border-t-transparent animate-spin'></span> : <>Create My Script <ArrowRight className="w-5 h-5" /></>}
                        </button>
                    </div>
                </form>
            </div>

            {content && (
                <div id="playground-result" className="max-w-4xl mx-auto mt-20 px-4 animate-in fade-in slide-in-from-bottom-10 duration-700">
                    <div className='flex items-center justify-between mb-8'>
                         <h2 className='text-2xl font-bold text-gray-900'>Your Professional Script</h2>
                         <button onClick={() => { navigator.clipboard.writeText(content); toast.success("Copied!"); }} className='flex items-center gap-2 px-5 py-2.5 bg-orange-50 text-orange-600 rounded-xl font-bold hover:bg-orange-100 transition-colors shadow-sm'>
                            <Copy className='w-4 h-4' /> Copy Script
                         </button>
                    </div>
                    <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 ring-1 ring-black/5">
                        <div className='bg-gray-50/50 px-10 py-5 border-b border-gray-100 flex items-center justify-between'>
                             <div className='flex items-center gap-2'>
                                <PenTool className='w-4 h-4 text-orange-500' />
                                <span className='text-[11px] font-black uppercase tracking-[0.2em] text-gray-400'>Structural Polish</span>
                             </div>
                        </div>
                        <div className="p-10 md:p-14 prose max-w-none text-gray-700 leading-relaxed text-lg">
                            <Markdown>{content}</Markdown>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default YTScriptCreator;
