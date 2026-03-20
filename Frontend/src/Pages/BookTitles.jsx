import { Sparkles, Copy, Download, ArrowRight, Book, BookOpen, PenTool, Image } from 'lucide-react'
import React, { useState } from 'react'
import axios from 'axios'
import { useAuth } from '@clerk/clerk-react';
import toast from 'react-hot-toast';
import Markdown from 'react-markdown';
import { useNavigate } from 'react-router-dom';

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

const BookTitles = () => {
    const navigate = useNavigate();
    const bookGenres = ['Historical Fiction', 'Science Fiction', 'Mystery', 'Crime', 'Nonfiction', 'Horror', 'Romance', 'Poem', 'Fantasy'];

    const [selectedGenre, setSelectedGenre] = useState('Historical Fiction')
    const [input, setInput] = useState('')
    const [loading, setLoading] = useState(false)
    const [content, setContent] = useState('')

    const { getToken } = useAuth()

    const onSubmitHandler = async (e) => {
        e.preventDefault();
        try {
            setLoading(true)
            const prompt = `Generate 10 compelling book titles for a ${selectedGenre} novel based on the topic: "${input}". Provide each title on a new line.`
            const { data } = await axios.post('/api/ai/generate-blog-title', { prompt },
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
                    AI Book Title Magic
                </h1>
                <p className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">
                    Every great story starts with a title. Use our AI to find the perfect name for your masterpiece.
                </p>
            </div>

            {/* Form Section */}
            <div className="max-w-4xl mx-auto bg-white p-6 md:p-12 rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100">
                <form onSubmit={onSubmitHandler} className="flex flex-col gap-10">
                    
                    <div className="flex flex-col gap-4">
                        <label className="text-lg font-bold text-gray-800">
                            What is the theme or core plot of your book?
                        </label>
                        <textarea
                            onChange={(e) => setInput(e.target.value)}
                            value={input}
                            className="w-full mt-1 p-6 bg-gray-50 border border-gray-200 rounded-2xl min-h-[140px] text-gray-700 focus:ring-4 focus:ring-amber-50 focus:border-amber-400 focus:bg-white outline-none transition-all placeholder:text-gray-400"
                            placeholder="e.g. A time traveler who accidentally deletes the internet..."
                            required
                        />
                    </div>

                    <div className="flex flex-col gap-4">
                        <label className="text-lg font-bold text-gray-800">
                            Select Book Genre
                        </label>
                        <div className="flex gap-3 flex-wrap">
                            {bookGenres.map((item) => (
                                <button
                                    key={item}
                                    type="button"
                                    onClick={() => setSelectedGenre(item)}
                                    className={`px-6 py-2.5 rounded-xl font-semibold transition-all shadow-sm border text-sm
                                    ${selectedGenre === item
                                            ? 'bg-amber-600 text-white border-amber-600 shadow-amber-100'
                                            : 'bg-white text-gray-600 border-gray-200 hover:border-amber-200 hover:bg-amber-50/30'}`}
                                >
                                    {item}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="text-center pt-4">
                        <button
                            disabled={loading}
                            className="w-full bg-gradient-to-r from-amber-600 to-orange-600 text-white px-12 py-5 rounded-2xl font-bold text-lg shadow-lg hover:shadow-2xl hover:translate-y-[-2px] transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                        >
                            {loading ? (
                                <span className='w-6 h-6 rounded-full border-3 border-white border-t-transparent animate-spin'></span>
                            ) : (
                                <>Discover Titles <BookOpen className="w-5 h-5 ml-1" /></>
                            )}
                        </button>
                    </div>
                </form>
            </div>

            {/* Result Area */}
            {content && (
                <div id="playground-result" className="max-w-4xl mx-auto mt-20 px-4 animate-in fade-in slide-in-from-bottom-10 duration-700">
                    <div className='flex items-center justify-between mb-8'>
                         <h2 className='text-2xl font-bold text-gray-900'>Your Potential Bestsellers</h2>
                         <button 
                            onClick={() => {
                                navigator.clipboard.writeText(content);
                                toast.success("Copied!");
                            }}
                            className='flex items-center gap-2 px-5 py-2.5 bg-amber-50 text-amber-600 rounded-xl font-bold hover:bg-amber-100 transition-colors shadow-sm'
                         >
                            <Copy className='w-4 h-4' /> Copy Selections
                         </button>
                    </div>
                    <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 ring-1 ring-black/5">
                        <div className='bg-gray-50/50 px-10 py-5 border-b border-gray-100 flex items-center gap-2'>
                             <BookOpen className='w-4 h-4 text-amber-600' />
                             <span className='text-[11px] font-black uppercase tracking-[0.2em] text-gray-400'>Creative titles</span>
                        </div>
                        <div className="p-10 md:p-14 prose max-w-none text-gray-800 leading-relaxed text-lg font-serif">
                            <Markdown>{content}</Markdown>
                        </div>
                    </div>
                </div>
            )}

            {/* Related Tools */}
            <div className="max-w-[1240px] mx-auto mt-40 px-6">
                <div className='flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4'>
                     <div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-3 tracking-tight border-none">Ready to Write?</h2>
                        <p className='text-gray-500 text-[17px]'>Once your title is set, dive into the actual drafting and visual planning.</p>
                     </div>
                     <button onClick={()=>navigate('/ai')} className='text-amber-600 font-bold hover:text-amber-800 transition-colors bg-amber-50 px-6 py-2.5 rounded-full text-sm'>
                        Tools Dashboard →
                     </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div onClick={()=>navigate('/ai/write-article')} className="p-10 bg-white rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-3 transition-all cursor-pointer group">
                        <div className='w-16 h-16 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-8 group-hover:scale-110 transition-all'>
                             <PenTool className='w-8 h-8' />
                        </div>
                        <h3 className="text-2xl font-bold mb-4 text-gray-800">Content Writer</h3>
                        <p className="text-gray-400 leading-relaxed">
                            Draft full chapters and narrative sections with AI assistance.
                        </p>
                    </div>

                    <div onClick={()=>navigate('/ai/blog-titles')} className="p-10 bg-white rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-3 transition-all cursor-pointer group">
                        <div className='w-16 h-16 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-8 group-hover:scale-110 transition-all'>
                             <BookOpen className='w-8 h-8' />
                        </div>
                        <h3 className="text-2xl font-bold mb-4 text-gray-800">Promotion Hooks</h3>
                        <p className="text-gray-400 leading-relaxed">
                            Generate marketing titles and social media hooks for your book.
                        </p>
                    </div>

                    <div onClick={()=>navigate('/ai/generate-images')} className="p-10 bg-white rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-3 transition-all cursor-pointer group">
                        <div className='w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-8 group-hover:scale-110 transition-all'>
                             <Image className='w-8 h-8' />
                        </div>
                        <h3 className="text-2xl font-bold mb-4 text-gray-800">Cover Designer</h3>
                        <p className="text-gray-400 leading-relaxed">
                            Imagine your book cover with descriptive AI image prompts.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookTitles;
