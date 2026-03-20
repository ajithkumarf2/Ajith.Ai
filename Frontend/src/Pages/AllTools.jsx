import React, { useMemo, useState } from 'react'
import { AiToolsData, AiToolCategories } from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import { useUser } from '@clerk/clerk-react'
import { Search, LayoutGrid, ArrowUpRight, Sparkles, Filter } from 'lucide-react'

const AllTools = () => {
    const navigate = useNavigate()
    const { user } = useUser()
    const [searchTerm, setSearchTerm] = useState('')
    const [selectedCategory, setSelectedCategory] = useState('All')

    const categories = useMemo(() => ['All', ...AiToolCategories], [])

    const filteredTools = useMemo(() => {
        const term = searchTerm.trim().toLowerCase()
        return AiToolsData.filter((tool) => {
            const matchesCategory = selectedCategory === 'All' || tool.category === selectedCategory
            if (!matchesCategory) return false
            if (!term) return true
            const title = tool.title.toLowerCase()
            const description = tool.description.toLowerCase()
            return title.includes(term) || description.includes(term)
        })
    }, [searchTerm, selectedCategory])

    return (
        <div className='bg-gray-50 pb-32'>

            {/* Hero Section */}
            <div className="text-center py-20 px-6 bg-white border-b border-gray-100">
                <div className='flex items-center justify-center gap-2 mb-6'>
                    <Sparkles className='w-5 h-5 text-indigo-600' />
                    <span className='text-xs font-black uppercase tracking-[0.3em] text-indigo-600/60'>Unlimited Possibilities</span>
                </div>
                <h1 className="text-4xl md:text-6xl font-black mb-6 tracking-tight text-gray-900 border-none">
                    Discover AI Tools
                </h1>
                <p className="text-gray-500 max-w-2xl mx-auto text-lg md:text-xl leading-relaxed font-medium">
                    From writing articles to editing images, our switchboard of AI models 
                    is ready to power your creativity.
                </p>

                {/* Search Bar in Hero */}
                <div className='mt-12 max-w-2xl mx-auto relative group'>
                    <Search className='absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-300 group-focus-within:text-indigo-500 transition-colors' />
                    <input
                        type='text'
                        placeholder='Search for a tool (e.g. "article", "image"...)'
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className='w-full py-6 pl-16 pr-8 bg-white rounded-2xl border border-gray-200 shadow-xl shadow-gray-100 focus:outline-none focus:ring-4 focus:ring-indigo-50 focus:border-indigo-400 text-lg transition-all placeholder:text-gray-300'
                    />
                </div>
            </div>

            {/* Main Content */}
            <div className='max-w-[1400px] mx-auto px-6 mt-16'>
                
                {/* Category Filters (Horizontal scroll on mobile, wrap on desktop) */}
                <div className='flex items-center gap-4 mb-12 flex-wrap'>
                    <div className='flex items-center gap-2 text-gray-400 mr-4'>
                        <Filter className='w-4 h-4' />
                        <span className='text-xs font-bold uppercase tracking-widest'>Filter</span>
                    </div>
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setSelectedCategory(category)}
                            className={`px-6 py-2.5 rounded-xl font-bold text-sm transition-all border
                                ${selectedCategory === category 
                                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-lg shadow-indigo-100' 
                                    : 'bg-white text-gray-500 border-gray-200 hover:border-indigo-200 hover:text-indigo-600'}`}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Grid */}
                {filteredTools.length === 0 ? (
                    <div className='py-40 text-center bg-white rounded-[3rem] border border-gray-100 shadow-sm'>
                        <LayoutGrid className='w-20 h-20 text-gray-100 mx-auto mb-6' />
                        <h3 className='text-2xl font-bold text-gray-800 tracking-tight'>No tools match your search</h3>
                        <p className='text-gray-400 mt-2 font-medium'>Try adjusting your keywords or category filters.</p>
                        <button 
                            onClick={() => {setSearchTerm(''); setSelectedCategory('All')}}
                            className='mt-8 text-indigo-600 font-bold underline decoration-2 underline-offset-4'
                        >
                            Reset all filters
                        </button>
                    </div>
                ) : (
                    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-8'>
                        {filteredTools.map((tool, index) => (
                            <div
                                key={index}
                                onClick={() => navigate(tool.path)}
                                className='group bg-white rounded-[2.5rem] border border-gray-100 p-10 shadow-sm hover:shadow-2xl hover:shadow-indigo-500/10 hover:-translate-y-3 transition-all duration-500 cursor-pointer relative overflow-hidden'
                            >
                                <div className='flex flex-col gap-8 relative z-10'>
                                    <div
                                        className='w-16 h-16 rounded-[1.25rem] flex items-center justify-center shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-500'
                                        style={{ background: `linear-gradient(135deg, ${tool.bg.from}, ${tool.bg.to})` }}
                                    >
                                        <tool.Icon className='w-8 h-8 text-white' />
                                    </div>
                                    <div>
                                        <h3 className='font-black text-gray-900 text-xl leading-tight group-hover:text-indigo-600 transition-colors'>
                                            {tool.title}
                                        </h3>
                                        <p className='text-gray-400 text-[15px] mt-4 leading-relaxed font-medium line-clamp-2'>
                                            {tool.description}
                                        </p>
                                    </div>
                                    
                                    <div className='mt-4 flex items-center justify-between'>
                                       <span className='inline-flex items-center px-4 py-1.5 rounded-full text-[10px] font-black tracking-widest uppercase bg-gray-50 text-gray-400 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors'>
                                         {tool.category}
                                       </span>
                                       <div className='w-12 h-12 rounded-full border border-gray-100 flex items-center justify-center group-hover:bg-indigo-600 group-hover:border-indigo-600 group-hover:text-white transition-all duration-500 shadow-sm'>
                                         <ArrowUpRight className='w-6 h-6 group-hover:scale-110 transition-transform' />
                                       </div>
                                    </div>
                                </div>
                                
                                {/* Subtle pattern overlay */}
                                <div className='absolute top-0 right-0 w-32 h-32 bg-gray-50/50 rounded-full translate-x-16 -translate-y-16 group-hover:bg-indigo-50/50 transition-colors duration-500 z-0'></div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default AllTools;
