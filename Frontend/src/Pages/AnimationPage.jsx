import React, { useState } from "react";
import { Copy, Sparkles, Film, FileText, Image, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import toast from 'react-hot-toast';

const AnimationPage = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [content, setContent] = useState('');

    const onSubmitHandler = (e) => {
        e.preventDefault();
        setLoading(true);
        // Mocking AI generation
        setTimeout(() => {
            setContent("## Scene 1: The School Entrance\n**Visual:** We see a wide shot of a modern school entrance with large glass windows.\n**Characters:** Alex is standing by the gates, looking nervous.\n**Dialogue:** [Internal Monologue] 'Today is the day... I hope I can make a good impression.'\n\n## Scene 2: The Hallway\n**Visual:** Mid-shot focusing on Alex's backpack as they walk through a crowded hallway.\n**Characters:** Background students moving in opposite directions.\n**Instruction:** Focus on the contrast between the vibrant hallway colors and Alex's pale expression.");
            setLoading(false);
            toast.success("Animation breakdown created!");
            setTimeout(() => {
                document.getElementById('playground-result')?.scrollIntoView({ behavior: 'smooth' });
            }, 100);
        }, 2000);
    };

    return (
        <div className="bg-gray-50 pb-24">

            {/* Hero Section */}
            <div className="text-center py-20 px-4">
                <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight text-gray-900 border-none">
                    Animation Video Scenes & Shots Breakdown
                </h1>
                <p className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">
                    This tool turns your animation script into a detailed breakdown of
                    scenes and shots, guiding animators with camera-ready prompts,
                    dialogues, and visual instructions.
                </p>
            </div>

            {/* Form Section */}
            <div className="max-w-4xl mx-auto bg-white p-6 md:p-12 rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100">
                <form onSubmit={onSubmitHandler} className="flex flex-col gap-10">
                    
                    {/* Script */}
                    <div className="flex flex-col gap-4">
                        <label className="text-lg font-bold text-gray-800">
                            What's your full animation story script?
                        </label>
                        <textarea
                            className="w-full mt-1 p-6 bg-gray-50 border border-gray-200 rounded-2xl min-h-[160px] text-gray-700 focus:ring-4 focus:ring-indigo-50 focus:border-indigo-400 focus:bg-white outline-none transition-all placeholder:text-gray-400"
                            placeholder="Paste your script here..."
                            required
                        />
                    </div>

                    {/* Characters */}
                    <div className="flex flex-col gap-4">
                        <label className="text-lg font-bold text-gray-800">
                            Who are the characters in the animation?
                        </label>
                        <textarea
                            className="w-full mt-1 p-6 bg-gray-50 border border-gray-200 rounded-2xl min-h-[120px] text-gray-700 focus:ring-4 focus:ring-indigo-50 focus:border-indigo-400 focus:bg-white outline-none transition-all placeholder:text-gray-400"
                            placeholder="Enter character descriptions..."
                            required
                        />
                    </div>

                    {/* Background */}
                    <div className="flex flex-col gap-4">
                        <label className="text-lg font-bold text-gray-800">
                            What backgrounds are available?
                        </label>
                        <textarea
                            className="w-full mt-1 p-6 bg-gray-50 border border-gray-200 rounded-2xl min-h-[120px] text-gray-700 focus:ring-4 focus:ring-indigo-50 focus:border-indigo-400 focus:bg-white outline-none transition-all placeholder:text-gray-400"
                            placeholder="e.g. school, forest, village..."
                            required
                        />
                    </div>

                    {/* Button */}
                    <div className="text-center pt-4">
                        <button
                            disabled={loading}
                            className="w-full bg-gradient-to-r from-purple-500 to-indigo-600 text-white px-12 py-5 rounded-2xl font-bold text-lg shadow-lg hover:shadow-2xl hover:translate-y-[-2px] transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                        >
                            {loading ? (
                                <span className='w-6 h-6 rounded-full border-3 border-white border-t-transparent animate-spin'></span>
                            ) : (
                                <>Create Content <ArrowRight className="w-5 h-5" /></>
                            )}
                        </button>
                    </div>
                </form>
            </div>

            {/* Results section (following same structure) */}
            {content && (
                <div id="playground-result" className="max-w-4xl mx-auto mt-20 px-4 animate-in fade-in slide-in-from-bottom-10 duration-700">
                    <div className='flex items-center justify-between mb-8'>
                         <h2 className='text-2xl font-bold text-gray-900'>Breakdown Result</h2>
                         <button className='flex items-center gap-2 px-5 py-2.5 bg-indigo-50 text-indigo-600 rounded-xl font-bold hover:bg-indigo-100 transition-colors shadow-sm'>
                            <Copy className='w-4 h-4' /> Copy Text
                         </button>
                    </div>
                    <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 p-10 md:p-14 whitespace-pre-wrap text-gray-700 leading-relaxed text-lg">
                        {content}
                    </div>
                </div>
            )}

            {/* Related Tools Section */}
            <div className="max-w-6xl mx-auto mt-32 px-6">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
                    <div>
                        <h2 className="text-3xl font-bold text-gray-900 border-none mb-3 tracking-tight">Expand your Vision</h2>
                        <p className="text-gray-500 text-[17px]">More tools to refine your storytelling and production workflow.</p>
                    </div>
                    <button onClick={() => navigate('/ai')} className="text-indigo-600 font-bold hover:text-indigo-800 transition-colors bg-indigo-50 px-6 py-2.5 rounded-full text-sm">
                        View Hub →
                    </button>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    <div className="p-10 bg-white rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-3 transition-all cursor-pointer group">
                        <div className="w-16 h-16 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-8 group-hover:scale-110 transition-all">
                            <Sparkles className="w-8 h-8" />
                        </div>
                        <h3 className="text-2xl font-bold mb-4 text-gray-800">Film Script Writer</h3>
                        <p className="text-gray-400 leading-relaxed">
                            Generate complete scripts with scenes and dialogues.
                        </p>
                    </div>

                    <div className="p-10 bg-white rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-3 transition-all cursor-pointer group">
                        <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-8 group-hover:scale-110 transition-all">
                            <Image className="w-8 h-8" />
                        </div>
                        <h3 className="text-2xl font-bold mb-4 text-gray-800">Visual Prompts</h3>
                        <p className="text-gray-400 leading-relaxed">
                            Convert scripts into detailed character and background prompts.
                        </p>
                    </div>

                    <div className="p-10 bg-white rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-3 transition-all cursor-pointer group">
                        <div className="w-16 h-16 rounded-2xl bg-orange-50 text-orange-600 flex items-center justify-center mb-8 group-hover:scale-110 transition-all">
                            <Film className="w-8 h-8" />
                        </div>
                        <h3 className="text-2xl font-bold mb-4 text-gray-800">Trailer Scripts</h3>
                        <p className="text-gray-400 leading-relaxed">
                            Create engaging, hype-building trailer scripts easily.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AnimationPage;
