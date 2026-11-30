import React from 'react'
import { AddToCard } from './AddToCard'

export const Header = () => {
    return (
        <>
            <header className="sticky top-0 z-50 bg-white shadow-sm">
                <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">

                    <a href="#" className="text-2xl font-bold text-indigo-600">MyShop</a>

                    <nav className="hidden items-center gap-8 md:flex">
                        <a href="#" className="text-sm font-medium text-gray-700 hover:text-indigo-600">Home</a>
                        <a href="#" className="text-sm font-medium text-gray-700 hover:text-indigo-600">Shop</a>
                        <a href="#" className="text-sm font-medium text-gray-700 hover:text-indigo-600">About</a>
                        <a href="#" className="text-sm font-medium text-gray-700 hover:text-indigo-600">Contact</a>
                    </nav>
                    <AddToCard/>
                </div>
            </header>
        </>
    )
}
