import React from 'react'
import { NavBar } from '../componets/NavBar'
import { Outlet } from 'react-router-dom'
import Footer from '../componets/Footer'

export default function Layout() {
    return (
        <div>
            <NavBar />
            <main className="bg-zinc-900 min-h-screen pb-3">
                <Outlet />
            </main>
            <Footer/>
        </div>
    )
}
