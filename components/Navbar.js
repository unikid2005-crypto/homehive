"use client"
import { useState } from "react"
import { CiMenuFries } from "react-icons/ci"
export function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    return (
        <nav className="bg-blue-50 shadow shadow-gray-300 w-full">
            <div className="h-16 px-5 flex justify-between items-center">
                <h1 className="text-3xl font-bold text-blue-700">HomeHive</h1>
                <ul className="hidden md:flex gap-8 text-sm font-semibold text-slate-700">
                    <li>Home</li>
                    <li>Apartments</li>
                    <li>Add Home</li>
                    <li>Profile</li>
                </ul>
                <div className="hidden md:block">
                    <button className="w-20 h-10 shadow text-white rounded bg-blue-600 hover:bg-blue-700 cursor-pointer transition-colors">Sign In</button>
                </div>
                <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                    <CiMenuFries size={24} />
                </button>
            </div>
            {isMenuOpen && (
                <div className="md:hidden bg-blue-50 px-5 pb-4">
                    <ul className="flex flex-col gap-4 text-sm font-semibold text-slate-700">
                        <li>Home</li>
                        <li>Apartments</li>
                        <li>Add Home</li>
                        <li>Profile</li>
                    </ul>
                    <button className="mt-4 w-full h-10 shadow text-white rounded bg-blue-600 hover:bg-blue-700 cursor-pointer transition-colors">Sign In</button>
                </div>
            )}
        </nav>
    )
}