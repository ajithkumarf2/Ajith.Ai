import { FileText, Sparkles, Copy, Download, ArrowRight, UserCheck, Briefcase } from 'lucide-react'
import React, { useState } from 'react'
import axios from 'axios';
import { useAuth } from '@clerk/clerk-react';
import toast from 'react-hot-toast';
import Markdown from 'react-markdown';
import { useNavigate } from 'react-router-dom';

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

const ReviewResume = () => {
    const navigate = useNavigate();
    const [input, setInput] = useState('')
    const [loading, setLoading] = useState(false)
    const [content, setContent] = useState('')

    const { getToken } = useAuth()

    const onSubmitHandler = async (e) => {
        e.preventDefault();
        try {
            setLoading(true)
            const formData = new FormData();
            formData.append('resume', input);

            const { data } = await axios.post('review-resume', formData, {
                headers: { Authorization: `Bearer ${await getToken()}` }
            });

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
                    AI Resume Reviewer
                </h1>
                <p className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">
                    Get deep analytical insights and actionable advice on your professional resume.
                    Optimize your chances and land that dream role.
                </p>
            </div>

            {/* Form Section */}
            <div className="max-w-4xl mx-auto bg-white p-6 md:p-12 rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100">
                <form onSubmit={onSubmitHandler} className="flex flex-col gap-10">
                    
                    <div className="flex flex-col gap-6">
                        <label className="text-lg font-bold text-gray-800">
                            Upload your professional Resume (PDF)
                        </label>
                        <div className="bg-gray-50 p-12 rounded-2xl shadow-inner border-2 border-dashed border-gray-200 flex flex-col items-center justify-center group hover:border-indigo-400 hover:bg-indigo-50/20 transition-all cursor-pointer relative">
                            <input 
                                onChange={(e) => setInput(e.target.files[0])} 
                                type="file" 
                                accept='application/pdf'
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" 
                                required 
                            />
                            <div className='flex flex-col items-center gap-4'>
                                <div className='w-16 h-16 bg-white rounded-full shadow-md flex items-center justify-center text-indigo-500 group-hover:scale-110 transition-transform'>
                                    <FileText className='w-8 h-8' />
                                </div>
                                <div className='text-center'>
                                    <p className='text-gray-700 font-bold'>Click to upload or drag and drop</p>
                                    <p className='text-xs text-gray-400 mt-2 font-medium uppercase tracking-wider'>Selected: {input ? (input.name || 'File ready') : 'No file chosen'}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="text-center pt-4">
                        <button
                            disabled={loading}
                            className="w-full bg-gradient-to-r from-teal-600 to-indigo-600 text-white px-12 py-5 rounded-2xl font-bold text-lg shadow-lg hover:shadow-2xl hover:translate-y-[-2px] transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                        >
                            {loading ? (
                                <span className='w-6 h-6 rounded-full border-3 border-white border-t-transparent animate-spin'></span>
                            ) : (
                                <>Analyze Resume <Sparkles className="w-5 h-5" /></>
                            )}
                        </button>
                    </div>
                </form>
            </div>

            {/* Result Area */}
            {content && (
                <div id="playground-result" className="max-w-4xl mx-auto mt-20 px-4 animate-in fade-in slide-in-from-bottom-10 duration-700">
                    <div className='flex items-center justify-between mb-8'>
                         <h2 className='text-2xl font-bold text-gray-900'>Detailed Analysis Report</h2>
                         <button 
                            onClick={() => {
                                navigator.clipboard.writeText(content);
                                toast.success("Copied!");
                            }}
                            className='flex items-center gap-2 px-5 py-2.5 bg-indigo-50 text-indigo-600 rounded-xl font-bold hover:bg-indigo-100 transition-colors shadow-sm'
                         >
                            <Copy className='w-4 h-4' /> Copy Report
                         </button>
                    </div>
                    <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 ring-1 ring-black/5">
                        <div className='bg-indigo-600 px-10 py-6 text-white flex items-center justify-between'>
                             <div className='flex items-center gap-3'>
                                <UserCheck className='w-5 h-5' />
                                <span className='text-[12px] font-black uppercase tracking-[0.2em]'>Review Summary</span>
                             </div>
                             <button className='p-2 hover:bg-white/10 rounded-lg transition-colors'>
                                <Download className='w-5 h-5' />
                             </button>
                        </div>
                        <div className="p-10 md:p-14 prose max-w-none text-gray-800 leading-relaxed text-lg">
                            <Markdown>{content}</Markdown>
                        </div>
                    </div>
                </div>
            )}

            {/* Related Tools */}
            <div className="max-w-[1240px] mx-auto mt-40 px-6">
                <div className='flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4'>
                     <div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-3 tracking-tight border-none">Career Advancement Tools</h2>
                        <p className='text-gray-500 text-[17px]'>Power up your professional profile with our specialized AI assistants.</p>
                     </div>
                     <button onClick={()=>navigate('/ai')} className='text-teal-600 font-bold hover:text-teal-800 transition-colors bg-teal-50 px-6 py-2.5 rounded-full text-sm'>
                        Back to Library â†’
                     </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div onClick={()=>navigate('/ai/community')} className="p-10 bg-white rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-3 transition-all cursor-pointer group">
                        <div className='w-16 h-16 rounded-2xl bg-teal-50 text-teal-600 flex items-center justify-center mb-8 group-hover:scale-110 transition-all'>
                             <UserCheck className='w-8 h-8' />
                        </div>
                        <h3 className="text-2xl font-bold mb-4 text-gray-800">Mock Interviews</h3>
                        <p className="text-gray-400 leading-relaxed">
                            Practice with AI-driven mock interviews tailored to your role.
                        </p>
                    </div>

                    <div onClick={()=>navigate('/ai/write-article')} className="p-10 bg-white rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-3 transition-all cursor-pointer group">
                        <div className='w-16 h-16 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-8 group-hover:scale-110 transition-all'>
                             <Briefcase className='w-8 h-8' />
                        </div>
                        <h3 className="text-2xl font-bold mb-4 text-gray-800">Cover Letters</h3>
                        <p className="text-gray-400 leading-relaxed">
                            Generate high-conversion cover letters based on your resume.
                        </p>
                    </div>

                    <div onClick={()=>navigate('/ai/blog-titles')} className="p-10 bg-white rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-3 transition-all cursor-pointer group">
                        <div className='w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-8 group-hover:scale-110 transition-all'>
                             <Sparkles className='w-8 h-8' />
                        </div>
                        <h3 className="text-2xl font-bold mb-4 text-gray-800">Portfolio Ideas</h3>
                        <p className="text-gray-400 leading-relaxed">
                            Get suggestions for projects to add to your professional portfolio.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ReviewResume;


