import { Sparkles, Copy, Download, ArrowRight, MessageSquare, Facebook, Twitter, Linkedin } from 'lucide-react'
import React, { useState } from 'react'
import axios from 'axios'
import { useAuth } from '@clerk/clerk-react';
import toast from 'react-hot-toast';
import Markdown from 'react-markdown';
import { useNavigate } from 'react-router-dom';

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

const SocialReplies = () => {
    const navigate = useNavigate();
    const [input, setInput] = useState('')
    const [platform, setPlatform] = useState('Facebook')
    const [loading, setLoading] = useState(false)
    const [content, setContent] = useState('')

    const { getToken } = useAuth()

    const onSubmitHandler = async (e) => {
        e.preventDefault();
        try {
            setLoading(true)
            const { data } = await axios.post('/api/ai/social-replies', {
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

    return (
        <div className='bg-gray-50 pb-24'>

            {/* Hero Section */}
            <div className="text-center py-20 px-6">
                <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight text-gray-900 border-none">
                     Smart Social Media Replies
                </h1>
                <p className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">
                    Instantly draft professional, engaging, and relevant replies for Facebook, Twitter, and LinkedIn comments.
                </p>
            </div>

            {/* Form Section */}
            <div className="max-w-4xl mx-auto bg-white p-6 md:p-12 rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100">
                <form onSubmit={onSubmitHandler} className="flex flex-col gap-10">
                    <div className="flex flex-col gap-4">
                        <label className="text-lg font-bold text-gray-800">
                             Target Platform:
                        </label>
                        <div className="grid grid-cols-3 gap-4">
                            {['Facebook', 'Twitter', 'LinkedIn'].map((p) => (
                                <button
                                    key={p}
                                    type="button"
                                    onClick={() => setPlatform(p)}
                                    className={`py-4 rounded-2xl font-bold transition-all flex items-center justify-center gap-2 border-2 ${
                                        platform === p 
                                        ? 'bg-blue-600 border-blue-600 text-white shadow-lg' 
                                        : 'bg-gray-50 border-gray-100 text-gray-400 hover:border-gray-200 hover:bg-white'
                                    }`}
                                >
                                    {p === 'Facebook' && <Facebook size={18} />}
                                    {p === 'Twitter' && <Twitter size={18} />}
                                    {p === 'LinkedIn' && <Linkedin size={18} />}
                                    {p}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="flex flex-col gap-4">
                        <label className="text-lg font-bold text-gray-800">
                             Paste Content of Comment/Post:
                        </label>
                        <textarea
                            onChange={(e) => setInput(e.target.value)}
                            value={input}
                            className="w-full mt-1 p-6 bg-gray-50 border border-gray-200 rounded-2xl min-h-[160px] text-gray-700 focus:ring-4 focus:ring-blue-50 focus:border-blue-400 focus:bg-white outline-none transition-all placeholder:text-gray-400"
                            placeholder="Paste the message you want to reply to here..."
                            required
                        />
                    </div>

                    <div className="text-center pt-4">
                        <button
                            disabled={loading}
                            className="w-full bg-linear-to-r from-blue-600 to-blue-700 text-white px-12 py-5 rounded-2xl font-bold text-lg shadow-lg hover:shadow-2xl hover:translate-y-[-2px] transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                        >
                            {loading ? (
                                <span className='w-6 h-6 rounded-full border-3 border-white border-t-transparent animate-spin'></span>
                            ) : (
                                <>Draft Smart Reply <ArrowRight className="w-5 h-5" /></>
                            )}
                        </button>
                    </div>
                </form>
            </div>

            {/* Result Area */}
            {content && (
                <div id="playground-result" className="max-w-4xl mx-auto mt-20 px-4 animate-in fade-in slide-in-from-bottom-10 duration-700">
                    <div className='flex items-center justify-between mb-8'>
                         <h2 className='text-2xl font-bold text-gray-900'>Drafting Engine Results</h2>
                         <button 
                            type="button"
                            onClick={() => {
                                navigator.clipboard.writeText(content);
                                toast.success("Copied!");
                            }}
                            className='flex items-center gap-2 px-5 py-2.5 bg-blue-50 text-blue-600 rounded-xl font-bold hover:bg-blue-100 transition-colors shadow-sm'
                         >
                            <Copy className='w-4 h-4' /> Copy Replies
                         </button>
                    </div>
                    <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 ring-1 ring-black/5">
                        <div className='bg-gray-50/50 px-10 py-5 border-b border-gray-100 flex items-center justify-between'>
                             <div className='flex items-center gap-2'>
                                <MessageSquare className='w-4 h-4 text-blue-500' />
                                <span className='text-[11px] font-black uppercase tracking-[0.2em] text-gray-400'>Intelligence output</span>
                             </div>
                        </div>
                        <div className="p-10 md:p-14 prose max-w-none text-gray-700 leading-relaxed text-lg">
                            <Markdown>{content}</Markdown>
                        </div>
                    </div>
                </div>
            )}

            {/* Related Tools */}
            <div className="max-w-[1240px] mx-auto mt-40 px-6">
                <div className='flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4'>
                     <div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-3 tracking-tight border-none">Workflow Steps</h2>
                        <p className='text-gray-500 text-[17px]'>Speed up your social engagement with these supporting tools.</p>
                     </div>
                     <button type="button" onClick={()=>navigate('/ai')} className='text-blue-600 font-bold hover:text-blue-800 transition-colors bg-blue-50 px-6 py-2.5 rounded-full text-sm'>
                        Back to Hub →
                     </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div onClick={()=>navigate('/ai/quora-answer')} className="p-10 bg-white rounded-4xl border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-3 transition-all cursor-pointer group">
                        <div className='w-16 h-16 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center mb-8 group-hover:scale-110 transition-all'>
                             <MessageSquare className='w-8 h-8' />
                        </div>
                        <h3 className="text-2xl font-bold mb-4 text-gray-800">Quora Expert</h3>
                        <p className="text-gray-400 leading-relaxed">
                            Draft full-length authority answers for Quora questions.
                        </p>
                    </div>

                    <div onClick={()=>navigate('/ai/insta-bio')} className="p-10 bg-white rounded-4xl border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-3 transition-all cursor-pointer group">
                        <div className='w-16 h-16 rounded-2xl bg-pink-50 text-pink-600 flex items-center justify-center mb-8 group-hover:scale-110 transition-all'>
                             <Linkedin className='w-8 h-8' />
                        </div>
                        <h3 className="text-2xl font-bold mb-4 text-gray-800">Profile Opt</h3>
                        <p className="text-gray-400 leading-relaxed">
                            Interconnect your workflow for better content cycles.
                        </p>
                    </div>

                    <div onClick={()=>navigate('/ai/motivational-post')} className="p-10 bg-white rounded-4xl border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-3 transition-all cursor-pointer group">
                        <div className='w-16 h-16 rounded-2xl bg-teal-50 text-teal-600 flex items-center justify-center mb-8 group-hover:scale-110 transition-all'>
                             <Sparkles className='w-8 h-8' />
                        </div>
                        <h3 className="text-2xl font-bold mb-4 text-gray-800">Quotes Gen</h3>
                        <p className="text-gray-400 leading-relaxed">
                            Interconnect your workflow for better content cycles.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SocialReplies;
