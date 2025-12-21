'use client';

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import Header from '../../components/Header'
import Image from 'next/image'

// Type definitions for categories
interface Category {
    slug: string
    name: string
    url: string
}

export default function Page() {
    const [categories, setCategories] = useState<Category[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || window.location.origin;
                const response = await fetch(`${baseUrl}/api/ex3`)

                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`)
                }
                const data = await response.json()
                setCategories(data)
            } catch (error) {
                console.error('Failed to fetch categories:', error)
                setError('Failed to load categories')
            } finally {
                setLoading(false)
            }
        }

        fetchCategories()
    }, [])

    if (loading) {
        return (
            <>
                <Header />
                <div className="min-h-screen bg-amber-50 flex items-center justify-center">
                    <div className="text-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600 mx-auto"></div>
                        <p className="mt-4 text-gray-600">Loading categories...</p>
                    </div>
                </div>
            </>
        )
    }

    if (error) {
        return (
            <>
                <Header />
                <div className="min-h-screen bg-amber-50 flex items-center justify-center">
                    <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md">
                        <div className="flex items-center">
                            <div className="flex-shrink-0">
                                <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                                </svg>
                            </div>
                            <div className="ml-3">
                                <h3 className="text-sm font-medium text-red-800">Error loading categories</h3>
                                <p className="mt-1 text-sm text-red-700">{error}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </>
        )
    }

    return (
        <>
            <Header />
            <div className="fixed right-6 top-1/2 z-50 transform -translate-y-1/2">
                <a href="/ai">
                    <button className="bg-teal-600 text-white px-5 py-3 rounded-full shadow-lg hover:bg-teal-700 transition-colors font-semibold text-base">
                        💬 Chatbot
                    </button>
                </a>
            </div>
            <div className="min-h-screen bg-amber-50 py-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Client Component Indicator */}
                    <div className="mb-6 bg-amber-300 rounded-lg p-6 shadow-lg">
                        <div className="flex items-center">
                            <div className="flex-shrink-0">
                                <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                                </svg>
                            </div>
                            <div className="ml-4">
                                <h3 className="text-lg font-semibold text-amber-800">Next.js Client Component</h3>
                                <p className="text-amber-700 mt-1">This component fetches data from /api/ex3 route handler on the client side</p>
                            </div>
                        </div>
                    </div>

                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-bold text-amber-700">Product Categories</h1>
                        <p className="mt-2 text-amber-600">Browse our collection by category</p>
                    </div>

                    {categories.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {categories.map((category) => (
                                <Link
                                    key={category.slug}
                                    href={`/ui/ex4/${category.slug}`}
                                    className="group"
                                >
                                    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer group-hover:scale-105">
                                        {/* Category Image Placeholder */}
                                        <div className="relative h-48 bg-gradient-to-br from-amber-300 to-amber-500">
                                            <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-10 transition-all duration-300 flex items-center justify-center">
                                                <div className="text-center text-white">
                                                    <Image
                                                        src={`https://dummyjson.com/image/300x200/fde68a/000000?text=${category.name}`}
                                                        alt={category.name}
                                                        fill
                                                        className="w-full h-48 object-cover"
                                                    />
                                                </div>
                                            </div>
                                        </div>

                                        <div className="p-6">
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <h2 className="text-xl font-semibold text-gray-900 mb-2 capitalize group-hover:text-amber-600 transition-colors duration-300">
                                                        {category.name}
                                                    </h2>
                                                    <p className="text-sm text-gray-500 mb-4">
                                                        Slug: {category.slug}
                                                    </p>
                                                    <div className="flex items-center text-xs text-amber-700 bg-amber-100 px-2 py-1 rounded-full w-fit">
                                                        <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                                                            <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd" />
                                                        </svg>
                                                        Client Side
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="flex items-center justify-between mt-4">
                                                <span className="text-amber-600 font-medium group-hover:text-amber-700 transition-colors duration-300">
                                                    Browse Category
                                                </span>
                                                <svg className="w-5 h-5 text-amber-600 group-hover:text-amber-700 group-hover:translate-x-1 transition-all duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                                </svg>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-12">
                            <div className="bg-white rounded-lg shadow-md p-8 max-w-md mx-auto">
                                <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2 2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-4.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 009.586 13H7" />
                                </svg>
                                <h3 className="text-lg font-semibold text-gray-900 mb-2">No Categories Found</h3>
                                <p className="text-gray-600">Unable to load product categories at this time.</p>
                            </div>
                        </div>
                    )}

                    {categories.length > 0 && (
                        <div className="mt-8 text-center text-gray-600">
                            <p>Showing {categories.length} categories</p>
                        </div>
                    )}
                </div>
            </div>
        </>
    )
}