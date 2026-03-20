import React, { useMemo, useState } from 'react'
import { AiToolsData, AiToolCategories } from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import { useUser } from '@clerk/clerk-react'
import { Search } from 'lucide-react'

const AiTools = () => {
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
    <div className='px-4 sm:px-10 xl:px-20 my-20'>

      {/* Search */}
      <div className='flex justify-center mb-8'>
        <div className='relative text-gray-400 focus-within:text-gray-600 w-full sm:max-w-md'>
          <Search className='pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6' />
          <input
            id='search-tool-input'
            type='text'
            placeholder='Search tools...'
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className='rounded-xl py-3 pl-10 pr-5 text-sm w-full bg-white border border-gray-200
              focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-sm text-gray-700'
          />
        </div>
      </div>

      {/* Mobile Category Chips */}
      <div className='lg:hidden mb-5'>
        <div className='flex gap-2 overflow-x-auto pb-1'>
          {categories.map((category) => {
            const isActive = category === selectedCategory
            return (
              <button
                key={category}
                type='button'
                onClick={() => setSelectedCategory(category)}
                className={`flex-shrink-0 rounded-full px-5 py-2 text-sm font-medium transition-all
                  ${isActive
                    ? 'bg-gradient-to-r from-[#3588F2] to-[#9234EA] text-white shadow'
                    : 'bg-white text-gray-600 border border-gray-200 hover:border-blue-300 hover:text-blue-600'
                  }`}
              >
                {category}
              </button>
            )
          })}
        </div>
      </div>

      {/* Body: Sidebar + Grid */}
      <div className='flex gap-6'>

        {/* Desktop Category Sidebar */}
        <aside className='hidden lg:block w-80 shrink-0'>
          <div className='rounded-xl bg-white border border-gray-100 shadow-sm p-6 sticky top-28'>
            <h4 className='text-sm uppercase tracking-wider text-gray-400 font-bold mb-5'>Categories</h4>
            <nav className='space-y-2 max-h-[100vh] overflow-y-auto pr-1'>
              {categories.map((category) => {
                const isActive = category === selectedCategory
                return (
                  <button
                    key={category}
                    type='button'
                    onClick={() => setSelectedCategory(category)}
                    className={`w-full text-left px-5 py-3 rounded-xl text-base font-medium transition-all
                      ${isActive
                        ? 'bg-gradient-to-r from-[#3588F2] to-[#9234EA] text-white shadow-sm'
                        : 'text-gray-600 hover:bg-blue-50 hover:text-blue-600'
                      }`}
                  >
                    {category}
                  </button>
                )
              })}
            </nav>
          </div>
        </aside>

        {/* Tools Grid */}
        <main className='flex-1'>
          {selectedCategory !== 'All' && (
            <div className='mb-5'>
              <h3 className='text-gray-700 font-semibold text-base'>{selectedCategory}</h3>
              <div className='w-10 h-0.5 bg-gradient-to-r from-[#3588F2] to-[#9234EA] rounded mt-1'></div>
            </div>
          )}

          {filteredTools.length === 0 ? (
            <div className='flex flex-col items-center justify-center py-24 text-center'>
              <div className='w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center mb-4'>
                <Search className='w-6 h-6 text-gray-400' />
              </div>
              <p className='text-gray-500 font-medium'>No tools found</p>
              <p className='text-gray-400 text-sm mt-1'>Try a different keyword or select another category.</p>
              <button
                onClick={() => { setSearchTerm(''); setSelectedCategory('All') }}
                className='mt-4 text-blue-500 text-sm hover:underline'
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className='grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6'>
              {filteredTools.map((tool, index) => (
                <div
                  key={index}
                  onClick={() => user && navigate(tool.path)}
                  className='group bg-white rounded-2xl border border-gray-100 shadow-sm p-7
                    hover:shadow-lg hover:-translate-y-1 transition-all duration-200 cursor-pointer'
                >
                  <div className='flex items-start gap-5'>
                    <div
                      className='w-14 h-14 rounded-2xl flex items-center justify-center shrink-0'
                      style={{ background: `linear-gradient(135deg, ${tool.bg.from}, ${tool.bg.to})` }}
                    >
                      <tool.Icon className='w-7 h-7 text-white' />
                    </div>
                    <div className='flex-1 min-w-0'>
                      <h3 className='font-semibold text-gray-800 text-base leading-snug truncate group-hover:text-blue-600 transition-colors'>
                        {tool.title}
                      </h3>
                      <p className='text-gray-400 text-sm mt-1.5 leading-relaxed line-clamp-2'>
                        {tool.description}
                      </p>
                    </div>
                  </div>
                  <div className='mt-4 pt-4 border-t border-gray-100 flex items-center justify-between'>
                    <span className='text-xs font-medium text-gray-400 bg-gray-50 px-3 py-1 rounded-full'>
                      {tool.category}
                    </span>
                    <span className='text-xs text-blue-500 font-medium group-hover:translate-x-0.5 transition-transform duration-200'>
                      Open →
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  )
}

export default AiTools
