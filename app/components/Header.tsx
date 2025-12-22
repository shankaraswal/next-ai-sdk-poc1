'use client';
import React, { useContext } from 'react'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { CartContext } from '@/app/contexts/CartContext';

export default function Header() {
    const { item } = useContext(CartContext)

    const pathname = usePathname()

    const navItems = [
        { name: 'Home', href: '/' },
        { name: 'Ex1 (Direct API)', href: '/ui/ex1' },
        { name: 'Ex2 (Route Handler)', href: '/ui/ex2' },
        { name: 'Ex3 (SSR)', href: '/ui/ex3' },
        { name: 'Ex4 (SSG)', href: '/ui/ex4' },
        { name: 'AI Chat', href: '/ai' },
        { name: 'Dev Status', href: '/dev-status' },
    ]

    return (
        <header className="bg-gray-800 shadow-lg">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="flex items-center">
                        <Link href="/" className="text-xl font-bold text-white">
                            sASWAL&apos;s
                        </Link>
                    </div>

                    <nav className="flex space-x-8">
                        {navItems.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center ${pathname === item.href
                                    ? 'bg-blue-600 text-white'
                                    : 'text-gray-300 hover:text-white hover:bg-gray-700'
                                    }`}
                            >
                                {item.name === 'Dev Status' && (
                                    <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                )}
                                {item.name === 'AI Chat' && (
                                    <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                                    </svg>
                                )}
                                {item.name}
                            </Link>
                        ))}
                    </nav>
                    <span className='bg-red-400 font-bold rounded-full w-6 h-6 text-center text-white'>{item}</span>
                </div>
            </div>
        </header>
    )
}