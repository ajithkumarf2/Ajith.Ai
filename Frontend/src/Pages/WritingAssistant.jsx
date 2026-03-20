import { Sparkles, Copy, Download, ArrowRight, Mail, FilePen, Mic, NotebookPenIcon, ActivitySquareIcon, MessageSquare, PenTool, Smile, Droplet, Video, BringToFront, Quote, NotepadTextDashed } from 'lucide-react'
import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { useAuth } from '@clerk/clerk-react';
import toast from 'react-hot-toast';
import Markdown from 'react-markdown';
import { useNavigate, useLocation } from 'react-router-dom';

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

const WritingAssistant = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const tool = queryParams.get('tool') || 'letter_writer';

    const [input, setInput] = useState('')
    const [loading, setLoading] = useState(false)
    const [content, setContent] = useState('')

    const { getToken } = useAuth()

    const toolConfig = {
        letter_writer: { title: 'Letter Writer Pro', icon: Mail, color: 'blue', shadow: 'shadow-blue-100', desc: 'Draft professional, heartfelt, or formal letters for any occasion.' },
        press_release: { title: 'Press Release Gen', icon: FilePen, color: 'red', shadow: 'shadow-red-50', desc: 'Professional news releases to share your brand updates.' },
        podcast_ad: { title: 'Podcast Ad Script', icon: Mic, color: 'green', shadow: 'shadow-green-50', desc: 'High-converting 15/30/60 second ad scripts for audio sponsors.' },
        survey_email: { title: 'Survey Invite Email', icon: Mail, color: 'purple', shadow: 'shadow-purple-50', desc: 'Enticing invitations to boost response rates for customer surveys.' },
        customer_survey: { title: 'Customer Survey Gen', icon: ActivitySquareIcon, color: 'orange', shadow: 'shadow-orange-50', desc: 'Genarate insightful survey questions for valuable feedback.' },
        event_invite: { title: 'Event Invitation', icon: NotebookPenIcon, color: 'pink', shadow: 'shadow-pink-50', desc: 'Professional invites for webinars, launches, or company events.' },
        research_paper: { title: 'Research Paper Gen', icon: FilePen, color: 'indigo', shadow: 'shadow-indigo-50', desc: 'Structured academic or professional research paper drafting.' },
        content_simplifier: { title: 'Content Simplifier', icon: PenTool, color: 'teal', shadow: 'shadow-teal-50', desc: 'Break down complex topics into easy-to-understand language.' },
        kids_script: { title: 'Kids Script Gen', icon: Smile, color: 'yellow', shadow: 'shadow-yellow-10', desc: 'Engaging, educational scripts for younger audiences.' },
        whiteboard_script: { title: 'Whiteboard Animation', icon: Droplet, color: 'sky', shadow: 'shadow-sky-50', desc: 'Detailed visual and speech cues for explainer animations.' },
        live_script: { title: 'Live Stream Script', icon: Video, color: 'rose', shadow: 'shadow-rose-100', desc: 'Engaging stream outlines to keep your live audience hooked.' },
        tv_script: { title: 'Television Broadcast', icon: BringToFront, color: 'amber', shadow: 'shadow-amber-50', desc: 'Pro-grade scripts for news, interviews, or TV segments.' },
        quotes: { title: 'Quotes Generator', icon: Quote, color: 'slate', shadow: 'shadow-slate-100', desc: 'Memorable and impactful quotes for social or branding.' },
        improver: { title: 'Text Improver', icon: Sparkles, color: 'fuchsia', shadow: 'shadow-fuchsia-50', desc: 'Polish your existing text for better grammar and flow.' },
        paper_writer: { title: 'Paper Writer Pro', icon: NotepadTextDashed, color: 'emerald', shadow: 'shadow-emerald-50', desc: 'Write high-quality reports and essays on any subject.' }
    }

    const config = toolConfig[tool] || toolConfig.letter_writer;

    const onSubmitHandler = async (e) => {
        e.preventDefault();
        try {
            setLoading(true)
            const { data } = await axios.post('/api/ai/writing-assistant', {
                prompt: input,
                tool: tool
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

            {/* Hero Section */}
            <div className="text-center py-20 px-6">
                <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight text-gray-900 border-none flex items-center justify-center gap-4">
                     <config.icon className={`w-12 h-12 text-${config.color}-500`} />
                     {config.title}
                </h1>
                <p className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">
                    Professional, persuasive, and context-aware writing for all your professional requirements. 
                </p>
            </div>

            {/* Form Section */}
            <div className={`max-w-4xl mx-auto bg-white p-6 md:p-12 rounded-3xl shadow-xl ${config.shadow} border border-gray-100`}>
                <form onSubmit={onSubmitHandler} className="flex flex-col gap-10">
                    <div className="flex flex-col gap-4">
                        <label className="text-lg font-bold text-gray-800">
                             Input Context, Topics, or Drafts:
                        </label>
                        <textarea
                            onChange={(e) => setInput(e.target.value)}
                            value={input}
                            className={`w-full mt-1 p-6 bg-gray-50 border border-gray-200 rounded-2xl min-h-[160px] text-gray-700 focus:ring-4 focus:ring-${config.color}-50 focus:border-${config.color}-400 focus:bg-white outline-none transition-all placeholder:text-gray-400`}
                            placeholder={`e.g. Complaint about late delivery, Invite to our annual tech conference, Script for a 30s ad for organic coffee...`}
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
                                <>Generate Professional Draft <ArrowRight className="w-5 h-5" /></>
                            )}
                        </button>
                    </div>
                </form>
            </div>

            {/* Result Area */}
            {content && (
                <div id="playground-result" className="max-w-4xl mx-auto mt-20 px-4 animate-in fade-in slide-in-from-bottom-10 duration-700">
                    <div className='flex items-center justify-between mb-8'>
                         <h2 className='text-2xl font-bold text-gray-900'>Final Draft Results</h2>
                         <button 
                            type="button"
                            onClick={() => {
                                navigator.clipboard.writeText(content);
                                toast.success("Copied!");
                            }}
                            className={`flex items-center gap-2 px-5 py-2.5 bg-${config.color}-50 text-${config.color}-600 rounded-xl font-bold hover:bg-${config.color}-100 transition-colors shadow-sm`}
                         >
                            <Copy className='w-4 h-4' /> Copy to Clipboard
                         </button>
                    </div>
                    <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 ring-1 ring-black/5">
                        <div className='bg-gray-50/50 px-10 py-5 border-b border-gray-100 flex items-center justify-between'>
                             <div className='flex items-center gap-2'>
                                <MessageSquare className={`w-4 h-4 text-${config.color}-500`} />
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
                        <h2 className="text-3xl font-bold text-gray-900 mb-3 border-none uppercase tracking-widest">More Specialized Wizards</h2>
                        <p className='text-gray-500 text-[17px]'>Complete your professional workflow with these other specialized modules.</p>
                     </div>
                     <button type="button" onClick={()=>navigate('/ai')} className='text-gray-600 font-bold hover:text-blue-800 transition-colors bg-gray-50 px-6 py-2.5 rounded-full text-sm'>
                        Back to Hub →
                     </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {Object.entries(toolConfig).map(([key, item]) => (
                        <div key={key} onClick={()=>navigate(`/ai/writing-assistant?tool=${key}`)} className="p-8 bg-white rounded-4xl border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-3 transition-all cursor-pointer group">
                            <div className={`w-12 h-12 rounded-xl bg-${item.color}-50 text-${item.color}-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-all shadow-inner`}>
                                <item.icon className='w-6 h-6' />
                            </div>
                            <h3 className="text-lg font-bold mb-2 text-gray-800">{item.title}</h3>
                            <p className="text-gray-400 leading-relaxed text-sm">
                                {item.desc.split('.')[0]}.
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default WritingAssistant;
