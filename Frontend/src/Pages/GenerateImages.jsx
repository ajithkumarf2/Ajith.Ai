import { Image as ImageIcon, Sparkles, Copy, Download, ArrowRight, Paintbrush, FileText, Film } from 'lucide-react'
import React, { useState } from 'react'
import axios from 'axios';
import { useAuth } from '@clerk/clerk-react';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

const GenerateImages = () => {
    const navigate = useNavigate();
    const imageStyle = ['Realistic', 'Ghibli style', 'Anime Style', 'Cartoon style', 'Fantasy style', '3D style', 'Portrait style']

    const [selectedStyle, setSelectedStyle] = useState('Realistic')
    const [input, setInput] = useState('')
    const [publish, setPublish] = useState(false)
    const [loading, setLoading] = useState(false)
    const [content, setContent] = useState('')

    const { getToken } = useAuth()

    const onSubmitHandler = async (e) => {
        e.preventDefault();
        try {
            setLoading(true)
            const prompt = `Generate an image of ${input} in the style ${selectedStyle}`
            const { data } = await axios.post('/api/ai/generate-image', { prompt, publish },
                { headers: { Authorization: `Bearer ${await getToken()}` } })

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
                    AI Image Engine
                </h1>
                <p className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">
                    Transform your wildest imaginations into stunning visual art. 
                    From cinematic realism to whimsical anime, the canvas is yours.
                </p>
            </div>

            {/* Form Section */}
            <div className="max-w-4xl mx-auto bg-white p-6 md:p-12 rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100">
                <form onSubmit={onSubmitHandler} className="flex flex-col gap-10">
                    
                    <div className="flex flex-col gap-4">
                        <label className="text-lg font-bold text-gray-800">
                            Describe the image you want to create
                        </label>
                        <textarea
                            onChange={(e) => setInput(e.target.value)}
                            value={input}
                            className="w-full mt-1 p-6 bg-gray-50 border border-gray-200 rounded-2xl min-h-[140px] text-gray-700 focus:ring-4 focus:ring-blue-50 focus:border-blue-400 focus:bg-white outline-none transition-all placeholder:text-gray-400 font-medium"
                            placeholder="e.g. A futuristic city in the clouds with flying whales..."
                            required
                        />
                    </div>

                    <div className="flex flex-col gap-4">
                        <label className="text-lg font-bold text-gray-800">
                            Choose an Artistic Style
                        </label>
                        <div className="flex gap-3 flex-wrap">
                            {imageStyle.map((item) => (
                                <button
                                    key={item}
                                    type="button"
                                    onClick={() => setSelectedStyle(item)}
                                    className={`px-6 py-2.5 rounded-xl font-semibold transition-all shadow-sm border text-sm
                                    ${selectedStyle === item
                                            ? 'bg-blue-600 text-white border-blue-600 shadow-blue-100'
                                            : 'bg-white text-gray-600 border-gray-200 hover:border-blue-200 hover:bg-blue-50/30'}`}
                                >
                                    {item}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="flex items-center justify-between p-6 bg-gray-50 rounded-2xl border border-gray-100">
                        <div>
                            <p className='text-gray-800 font-bold'>Community Showcase</p>
                            <p className='text-xs text-gray-500 font-medium'>Allow others to see this masterpiece in the community hub.</p>
                        </div>
                        <label className='relative cursor-pointer'>
                            <input type="checkbox" onChange={(e) => setPublish(e.target.checked)} checked={publish} className='sr-only peer' />
                            <div className="w-14 h-7 bg-slate-200 rounded-full peer-checked:bg-blue-600 transition-colors relative">
                                <div className={`absolute left-1.5 top-1.5 w-4 h-4 bg-white rounded-full transition-transform ${publish ? 'translate-x-[28px]' : 'translate-x-0'}`}></div>
                            </div>
                        </label>
                    </div>

                    <div className="text-center pt-4">
                        <button
                            disabled={loading}
                            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-12 py-5 rounded-2xl font-bold text-lg shadow-lg hover:shadow-2xl hover:translate-y-[-2px] transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                        >
                            {loading ? (
                                <span className='w-6 h-6 rounded-full border-3 border-white border-t-transparent animate-spin'></span>
                            ) : (
                                <>Generate Masterpiece <ImageIcon className="w-5 h-5 ml-1" /></>
                            )}
                        </button>
                    </div>
                </form>
            </div>

            {/* Result Area */}
            {content && (
                <div id="playground-result" className="max-w-4xl mx-auto mt-20 px-4 animate-in zoom-in-95 duration-500">
                    <div className='flex items-center justify-between mb-8'>
                         <h2 className='text-2xl font-bold text-gray-900'>Your AI Creation</h2>
                         <button 
                            onClick={() => {
                                const link = document.createElement('a');
                                link.href = content;
                                link.download = 'generated-image.png';
                                link.click();
                                toast.success("Downloading!");
                            }}
                            className='flex items-center gap-2 px-5 py-2.5 bg-blue-50 text-blue-600 rounded-xl font-bold hover:bg-blue-100 transition-colors shadow-sm'
                         >
                            <Download className='w-4 h-4' /> Download Image
                         </button>
                    </div>
                    <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 ring-1 ring-black/5 p-4">
                        <div className="w-full aspect-square md:aspect-video flex items-center justify-center rounded-2xl overflow-hidden bg-gray-50">
                            <img src={content} alt="Generated AI" className='object-contain w-full h-full shadow-inner shadow-black/5'/>
                        </div>
                    </div>
                </div>
            )}

            {/* Related Tools */}
            <div className="max-w-[1240px] mx-auto mt-40 px-6">
                <div className='flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4'>
                     <div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-3 tracking-tight border-none">Visual Design Suite</h2>
                        <p className='text-gray-500 text-[17px]'>Once you have your base image, use these tools to refine and enhance.</p>
                     </div>
                     <button onClick={()=>navigate('/ai')} className='text-blue-600 font-bold hover:text-blue-800 transition-colors bg-blue-50 px-6 py-2.5 rounded-full text-sm'>
                        View More →
                     </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div onClick={()=>navigate('/ai/remove-background')} className="p-10 bg-white rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-3 transition-all cursor-pointer group">
                        <div className='w-16 h-16 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-8 group-hover:scale-110 transition-all'>
                             <Paintbrush className='w-8 h-8' />
                        </div>
                        <h3 className="text-2xl font-bold mb-4 text-gray-800">Background Remover</h3>
                        <p className="text-gray-400 leading-relaxed">
                            Perfect your images by removing distracting backgrounds with one click.
                        </p>
                    </div>

                    <div onClick={()=>navigate('/ai/write-article')} className="p-10 bg-white rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-3 transition-all cursor-pointer group">
                        <div className='w-16 h-16 rounded-2xl bg-orange-50 text-orange-600 flex items-center justify-center mb-8 group-hover:scale-110 transition-all'>
                             <FileText className='w-8 h-8' />
                        </div>
                        <h3 className="text-2xl font-bold mb-4 text-gray-800">Visual Storytelling</h3>
                        <p className="text-gray-400 leading-relaxed">
                            Generate blog posts and narrations to accompany your visual content.
                        </p>
                    </div>

                    <div onClick={()=>navigate('/ai/animation-breakdown')} className="p-10 bg-white rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-3 transition-all cursor-pointer group">
                        <div className='w-16 h-16 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center mb-8 group-hover:scale-110 transition-all'>
                             <Film className='w-8 h-8' />
                        </div>
                        <h3 className="text-2xl font-bold mb-4 text-gray-800">Scene Breakdown</h3>
                        <p className="text-gray-400 leading-relaxed">
                            Turn your images into a structured animation storyboard script.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GenerateImages;
