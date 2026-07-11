import { Sparkles, Copy, Download, ArrowRight, Scissors, ImageIcon, Eraser, Film } from 'lucide-react'
import React, { useState } from 'react'
import axios from 'axios';
import { useAuth } from '@clerk/clerk-react';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

const RemoveObject = () => {
    const navigate = useNavigate();
    const [input, setInput] = useState('')
    const [object, setObject] = useState('')
    const [loading, setLoading] = useState(false)
    const [content, setContent] = useState('')

    const { getToken } = useAuth()

    const onSubmitHandler = async (e) => {
        e.preventDefault();
        try {
            if (object.trim().split(/\s+/).length > 2) {
                return toast.error('Please enter only one or two words (e.g., "red watch")')
            }
            setLoading(true)
            const formData = new FormData();
            formData.append('image', input);
            formData.append('object', object);

            const { data } = await axios.post('remove-object', formData, {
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
                    AI Object Eraser
                </h1>
                <p className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">
                    Remove unwanted objects, people, or text from your photos seamlessly.
                    Just name it, and our AI will handle the rest.
                </p>
            </div>

            {/* Form Section */}
            <div className="max-w-4xl mx-auto bg-white p-6 md:p-12 rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100">
                <form onSubmit={onSubmitHandler} className="flex flex-col gap-10">
                    
                    <div className="flex flex-col gap-6">
                        <label className="text-lg font-bold text-gray-800">
                            Upload source image
                        </label>
                        <div className="bg-gray-50 p-12 rounded-2xl shadow-inner border-2 border-dashed border-gray-200 flex flex-col items-center justify-center group hover:border-purple-400 hover:bg-purple-50/20 transition-all cursor-pointer relative">
                            <input 
                                onChange={(e) => setInput(e.target.files[0])} 
                                type="file" 
                                accept='image/*'
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" 
                                required 
                            />
                            <div className='flex flex-col items-center gap-4'>
                                <div className='w-16 h-16 bg-white rounded-full shadow-md flex items-center justify-center text-purple-600 group-hover:scale-110 transition-transform'>
                                    <ImageIcon className='w-8 h-8' />
                                </div>
                                <div className='text-center'>
                                    <p className='text-gray-700 font-bold'>Click to choose image or drop here</p>
                                    <p className='text-xs text-gray-400 mt-2 font-medium uppercase tracking-wider'>Selected: {input ? (input.name || 'Image ready') : 'No image selected'}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col gap-4">
                        <label className="text-lg font-bold text-gray-800">
                            What should we remove?
                        </label>
                        <input
                            type="text"
                            onChange={(e) => setObject(e.target.value)}
                            value={object}
                            className="w-full p-5 bg-gray-50 border border-gray-200 rounded-xl text-gray-700 focus:ring-4 focus:ring-purple-50 focus:border-purple-400 focus:bg-white outline-none transition-all placeholder:text-gray-400 font-medium"
                            placeholder="e.g. power lines, stranger in background, watermark..."
                            required
                        />
                         <p className='text-xs text-gray-400 italic'>Note: Describe the specific object clearly for best results.</p>
                    </div>

                    <div className="text-center pt-4">
                        <button
                            disabled={loading}
                            className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white px-12 py-5 rounded-2xl font-bold text-lg shadow-lg hover:shadow-2xl hover:translate-y-[-2px] transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                        >
                            {loading ? (
                                <span className='w-6 h-6 rounded-full border-3 border-white border-t-transparent animate-spin'></span>
                            ) : (
                                <>Erase Object <Scissors className="w-5 h-5" /></>
                            )}
                        </button>
                    </div>
                </form>
            </div>

            {/* Result Area */}
            {content && (
                <div id="playground-result" className="max-w-4xl mx-auto mt-20 px-4 animate-in slide-in-from-bottom-10 duration-700">
                    <div className='flex items-center justify-between mb-8'>
                         <h2 className='text-2xl font-bold text-gray-900'>Cleaned Image</h2>
                         <button 
                            onClick={() => {
                                const link = document.createElement('a');
                                link.href = content;
                                link.download = 'cleaned.png';
                                link.click();
                                toast.success("Downloading!");
                            }}
                            className='flex items-center gap-2 px-5 py-2.5 bg-purple-50 text-purple-600 rounded-xl font-bold hover:bg-purple-100 transition-colors shadow-sm'
                         >
                            <Download className='w-4 h-4' /> Download Image
                         </button>
                    </div>
                    <div className="bg-white p-6 rounded-3xl shadow-2xl overflow-hidden border border-gray-100 flex items-center justify-center">
                        <img src={content} alt="cleaned result" className='max-w-full max-h-[600px] object-contain rounded-xl'/>
                    </div>
                </div>
            )}

            {/* Related Tools */}
            <div className="max-w-[1240px] mx-auto mt-40 px-6">
                <div className='flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4'>
                     <div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-3 tracking-tight border-none">Visual Retouching Kit</h2>
                        <p className='text-gray-500 text-[17px]'>Advanced AI tools for professional-grade photo manipulation.</p>
                     </div>
                     <button onClick={()=>navigate('/ai')} className='text-purple-600 font-bold hover:text-purple-700 transition-colors bg-purple-50 px-6 py-2.5 rounded-full text-sm'>
                        Explore More â†’
                     </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div onClick={()=>navigate('/ai/remove-background')} className="p-10 bg-white rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-3 transition-all cursor-pointer group">
                        <div className='w-16 h-16 rounded-2xl bg-orange-50 text-orange-600 flex items-center justify-center mb-8 group-hover:scale-110 transition-all'>
                             <Eraser className='w-8 h-8' />
                        </div>
                        <h3 className="text-2xl font-bold mb-4 text-gray-800">Background Eraser</h3>
                        <p className="text-gray-400 leading-relaxed">
                            Remove the entire background while keeping your subject perfectly intact.
                        </p>
                    </div>

                    <div onClick={()=>navigate('/ai/generate-images')} className="p-10 bg-white rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-3 transition-all cursor-pointer group">
                        <div className='w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-8 group-hover:scale-110 transition-all'>
                             <Sparkles className='w-8 h-8' />
                        </div>
                        <h3 className="text-2xl font-bold mb-4 text-gray-800">Art Generator</h3>
                        <p className="text-gray-400 leading-relaxed">
                            Start from scratch and generate a completely new image from text.
                        </p>
                    </div>

                    <div onClick={()=>navigate('/ai/animation-breakdown')} className="p-10 bg-white rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-3 transition-all cursor-pointer group">
                        <div className='w-16 h-16 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-8 group-hover:scale-110 transition-all'>
                             <Film className='w-8 h-8' />
                        </div>
                        <h3 className="text-2xl font-bold mb-4 text-gray-800">Storyboarding</h3>
                        <p className="text-gray-400 leading-relaxed">
                            Map out your next animation project using your retouched assets.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RemoveObject;


