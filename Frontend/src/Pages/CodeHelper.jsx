import { Sparkles, Copy, Download, ArrowRight, Code2, Laptop2, SquareCode, ActivitySquareIcon, Bug, Lightbulb, Braces } from 'lucide-react'
import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { useAuth } from '@clerk/clerk-react';
import toast from 'react-hot-toast';
import Markdown from 'react-markdown';
import { useNavigate, useLocation } from 'react-router-dom';

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

const CodeHelper = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const action = queryParams.get('action') || 'generate';

    const [input, setInput] = useState('')
    const [loading, setLoading] = useState(false)
    const [content, setContent] = useState('')

    const { getToken } = useAuth()

    const actionConfig = {
        convert: { title: 'Code Converter', icon: Code2, color: 'purple', shadow: 'shadow-purple-100' },
        document: { title: 'Code Documentation', icon: Laptop2, color: 'blue', shadow: 'shadow-blue-100' },
        generate: { title: 'Logic Generator', icon: SquareCode, color: 'green', shadow: 'shadow-green-100' },
        refactor: { title: 'Code Refactor', icon: ActivitySquareIcon, color: 'orange', shadow: 'shadow-orange-100' },
        debug: { title: 'Bug Detector', icon: Bug, color: 'red', shadow: 'shadow-red-50' },
        explain: { title: 'Code Explainer', icon: Lightbulb, color: 'yellow', shadow: 'shadow-yellow-50' }
    }

    const config = actionConfig[action] || actionConfig.generate;

    const onSubmitHandler = async (e) => {
        e.preventDefault();
        try {
            setLoading(true)
            const { data } = await axios.post('/api/ai/code', {
                prompt: input,
                action: action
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
    }, [action]);

    return (
        <div className='bg-gray-50 pb-24'>

            {/* Hero Section */}
            <div className="text-center py-20 px-6">
                <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight text-gray-900 border-none flex items-center justify-center gap-4">
                     <config.icon className={`w-12 h-12 text-${config.color}-500`} />
                     {config.title}
                </h1>
                <p className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed font-mono">
                    Accelerate your development cycle with AI-powered code {action}. 
                </p>
            </div>

            {/* Form Section */}
            <div className={`max-w-4xl mx-auto bg-white p-6 md:p-12 rounded-3xl shadow-xl ${config.shadow} border border-gray-100`}>
                <form onSubmit={onSubmitHandler} className="flex flex-col gap-10">
                    <div className="flex flex-col gap-4">
                        <label className="text-lg font-bold text-gray-800 font-mono">
                             Paste Snippet or Requirements:
                        </label>
                        <textarea
                            onChange={(e) => setInput(e.target.value)}
                            value={input}
                            className={`w-full mt-1 p-6 bg-gray-900 border border-gray-800 rounded-2xl min-h-[220px] text-green-400 font-mono focus:ring-4 focus:ring-${config.color}-50 focus:border-${config.color}-400 outline-none transition-all placeholder:text-gray-600`}
                            placeholder={`Paste your code or describe the logic here...`}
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
                                <>Compile Intelligence <ArrowRight className="w-5 h-5" /></>
                            )}
                        </button>
                    </div>
                </form>
            </div>

            {/* Result Area */}
            {content && (
                <div id="playground-result" className="max-w-4xl mx-auto mt-20 px-4 animate-in fade-in slide-in-from-bottom-10 duration-700">
                    <div className='flex items-center justify-between mb-8'>
                         <h2 className='text-2xl font-bold text-gray-900'>Compiled Result</h2>
                         <button 
                            type="button"
                            onClick={() => {
                                navigator.clipboard.writeText(content);
                                toast.success("Copied!");
                            }}
                            className={`flex items-center gap-2 px-5 py-2.5 bg-${config.color}-50 text-${config.color}-600 rounded-xl font-bold hover:bg-${config.color}-100 transition-colors shadow-sm`}
                         >
                            <Copy className='w-4 h-4' /> Copy Code
                         </button>
                    </div>
                    <div className="bg-[#0f172a] rounded-3xl shadow-2xl overflow-hidden border border-slate-800 ring-1 ring-black/5">
                        <div className='bg-slate-900/80 px-10 py-5 border-b border-slate-800 flex items-center justify-between'>
                             <div className='flex items-center gap-2'>
                                <Braces className={`w-4 h-4 text-${config.color}-400`} />
                                <span className='text-[11px] font-black uppercase tracking-[0.2em] text-slate-500'>Output Console</span>
                             </div>
                        </div>
                        <div className="p-10 md:p-14 prose prose-invert max-w-none text-slate-300 leading-relaxed text-lg font-mono">
                            <Markdown>{content}</Markdown>
                        </div>
                    </div>
                </div>
            )}

            {/* Tool Selector */}
            <div className="max-w-[1240px] mx-auto mt-40 px-6">
                <div className='flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4'>
                     <div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-3 tracking-tight border-none">Dev Workflow Tools</h2>
                        <p className='text-gray-500 text-[17px]'>Accelerate your coding tasks with these specialized modules.</p>
                     </div>
                     <button type="button" onClick={()=>navigate('/ai')} className='text-gray-600 font-bold hover:text-blue-800 transition-colors bg-gray-50 px-6 py-2.5 rounded-full text-sm'>
                        Back to Hub →
                     </button>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
                    {Object.entries(actionConfig).map(([key, config]) => (
                        <div 
                            key={key} 
                            onClick={()=>navigate(`/ai/code?action=${key}`)} 
                            className={`p-6 bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all cursor-pointer group text-center ${action === key ? 'ring-2 ring-indigo-500' : ''}`}
                        >
                            <div className={`w-12 h-12 rounded-xl mx-auto flex items-center justify-center mb-4 transition-all bg-gray-50 text-gray-400 group-hover:bg-${config.color}-50 group-hover:text-${config.color}-600`}>
                                <config.icon size={24} />
                            </div>
                            <span className="font-bold text-gray-700 text-sm whitespace-nowrap">{config.title.split(' ')[1] || config.title}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default CodeHelper;
