import React from 'react'
import Header from './Header'
import Home from './NavBar/Home'
import { BrowserRouter , Routes, Route } from 'react-router-dom'
import Services from './NavBar/Services'
import ProjectDetails from './NavBar/ProjectDetails'
import Blog from './NavBar/Blog'
import AboutUs from './NavBar/AboutUs'
import Contact from './NavBar/Contact'
import AlehsaSoftechSolutions from './NavBar/AlehsaSoftechSolutions'
import ServicesDetails from './NavBar/ServicesDetails'
import BlogWithSidebar from './NavBar/BlogWithSidebar'
import BlogDetails from './NavBar/BlogDetails'
import FoterSection from './FoterSection'

const Browser = () => {
  return (
    <div>
        <BrowserRouter>
            <Header />
            <Routes>
                <Route path='/' element={<Home />}/>
                <Route path='/AlehsaSoftechSolutions' element = {<AlehsaSoftechSolutions />}/>
                <Route path='/Services' element = {<Services />}/>
                <Route path='/ServicesDetails' element ={<ServicesDetails />} />
                <Route path='/ProjectDetails' element = {<ProjectDetails/>}/>
                <Route path='/Blog' element = {<Blog />}/>
                <Route path='/BlogWithSidebar' element = {<BlogWithSidebar />} />
                <Route path='/BlogDetails' element = {<BlogDetails />} />
                <Route path='/AboutUs' element ={<AboutUs />}/>
                <Route path='/Contact' element ={<Contact />}/>
            </Routes>
            <FoterSection />
        </BrowserRouter>
    </div>
  )
}

export default Browser