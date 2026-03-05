import React, { useEffect } from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './Pages/Home.jsx'
import Layout from './Pages/Layout.jsx'
import Dashboard from './Pages/Dashboard.jsx'
import WriteArticle from './Pages/WriteArticle.jsx'
import BlogTitles from './Pages/BlogTitles.jsx'
import GenerativeImages from './Pages/GenerateImages.jsx'
import RemoveObject from './Pages/RemoveObject.jsx'
import RemoveBackground from './Pages/RemoveBackground.jsx'
import ReviewResume from './Pages/ReviewResume.jsx'
import Community from './Pages/Community.jsx'
import { useAuth } from '@clerk/clerk-react'
import {Toaster} from 'react-hot-toast'

const App = () => {

  return (
    <div>
      <Toaster />
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/ai' element={<Layout/>}>
          <Route index element={<Dashboard/>}/>
          <Route path='write-article' element={<WriteArticle/>}/>
          <Route path='blog-titles' element={<BlogTitles/>}/>
          <Route path='generate-images' element={<GenerativeImages/>}/>
          <Route path='remove-background' element={<RemoveBackground/>}/>
          <Route path='remove-object' element={<RemoveObject/>}/>
          <Route path='review-resume' element={<ReviewResume/>}/>
          <Route path='community' element={<Community/>}/>
        </Route>
      </Routes>
    </div>
  )
}

export default App
