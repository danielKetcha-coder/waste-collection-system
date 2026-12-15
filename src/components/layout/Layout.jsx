import React from 'react'
import Navbar from './Navbar'
import { Outlet } from 'react-router'
import Footer from './Footer'
import { Toaster } from 'sonner'

const Layout = () => {
  return (
    <>
        <Navbar />
        <main className="pt-24">
            <Outlet />
        </main>
        <Footer />
        <Toaster richColors position='top-right' />
    </>
  )
}

export default Layout