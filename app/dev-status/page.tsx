'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Header from '../components/Header';
import { ThemeProvider } from '../contexts/CartContext';

interface HealthCheck {
    name: string;
    status: 'healthy' | 'unhealthy' | 'checking';
    message: string;
    responseTime?: number;
}

interface BuildInfo {
    nextVersion: string;
    reactVersion: string;
    nodeVersion: string;
    buildTime: string;
    environment: string;
}

export default function DevStatusPage() {
    const [healthChecks, setHealthChecks] = useState<HealthCheck[]>([]);
    const [buildInfo, setBuildInfo] = useState<BuildInfo | null>(null);

    useEffect(() => {
        const checkHealth = async () => {
            const checks: HealthCheck[] = [
                { name: 'API Ex2', status: 'checking', message: 'Checking products API...' },
                { name: 'API Ex3', status: 'checking', message: 'Checking categories API...' },
                { name: 'AI Chat API', status: 'checking', message: 'Checking AI chat endpoint...' },
                { name: 'External API', status: 'checking', message: 'Checking DummyJSON API...' }
            ];

            setHealthChecks(checks);

            // Check API Ex2
            try {
                const start = Date.now();
                const response = await fetch('/api/ex2');
                const responseTime = Date.now() - start;

                checks[0] = {
                    name: 'API Ex2',
                    status: response.ok ? 'healthy' : 'unhealthy',
                    message: response.ok ? 'Products API is working' : `HTTP ${response.status}`,
                    responseTime
                };
            } catch {
                checks[0] = {
                    name: 'API Ex2',
                    status: 'unhealthy',
                    message: 'Failed to connect to products API'
                };
            }

            // Check API Ex3
            try {
                const start = Date.now();
                const response = await fetch('/api/ex3');
                const responseTime = Date.now() - start;

                checks[1] = {
                    name: 'API Ex3',
                    status: response.ok ? 'healthy' : 'unhealthy',
                    message: response.ok ? 'Categories API is working' : `HTTP ${response.status}`,
                    responseTime
                };
            } catch {
                checks[1] = {
                    name: 'API Ex3',
                    status: 'unhealthy',
                    message: 'Failed to connect to categories API'
                };
            }

            // Check AI Chat API
            try {
                const start = Date.now();
                const response = await fetch('/api/chat', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        messages: [
                            {
                                role: 'user',
                                content: 'test'
                            }
                        ]
                    })
                });
                const responseTime = Date.now() - start;

                checks[2] = {
                    name: 'AI Chat API',
                    status: response.ok ? 'healthy' : 'unhealthy',
                    message: response.ok ? 'AI chat endpoint is working' : `HTTP ${response.status}`,
                    responseTime
                };
            } catch {
                checks[2] = {
                    name: 'AI Chat API',
                    status: 'unhealthy',
                    message: 'Failed to connect to AI chat API'
                };
            }

            // Check External API
            try {
                const start = Date.now();
                const response = await fetch('https://dummyjson.com/products?limit=1');
                const responseTime = Date.now() - start;

                checks[3] = {
                    name: 'External API',
                    status: response.ok ? 'healthy' : 'unhealthy',
                    message: response.ok ? 'DummyJSON API is accessible' : `HTTP ${response.status}`,
                    responseTime
                };
            } catch {
                checks[3] = {
                    name: 'External API',
                    status: 'unhealthy',
                    message: 'Failed to connect to DummyJSON API'
                };
            }

            setHealthChecks([...checks]);
        };

        const getBuildInfo = () => {
            setBuildInfo({
                nextVersion: '15.5.7',
                reactVersion: '19.1.0',
                nodeVersion: typeof window !== 'undefined' ? 'Browser' : 'Unknown',
                buildTime: new Date().toISOString(),
                environment: process.env.NODE_ENV || 'development'
            });
        };

        Promise.all([checkHealth(), getBuildInfo()]);
    }, []);

    const getStatusColor = (status: HealthCheck['status']) => {
        switch (status) {
            case 'healthy': return 'text-green-600 bg-green-100';
            case 'unhealthy': return 'text-red-600 bg-red-100';
            case 'checking': return 'text-yellow-600 bg-yellow-100';
            default: return 'text-gray-600 bg-gray-100';
        }
    };

    const getStatusIcon = (status: HealthCheck['status']) => {
        switch (status) {
            case 'healthy':
                return (
                    <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                );
            case 'unhealthy':
                return (
                    <svg className="w-5 h-5 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                );
            case 'checking':
                return (
                    <svg className="w-5 h-5 text-yellow-600 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                );
            default:
                return null;
        }
    };

    const overallStatus = healthChecks.every(check => check.status === 'healthy') ? 'healthy' :
        healthChecks.some(check => check.status === 'checking') ? 'checking' : 'unhealthy';

    return (
        <ThemeProvider>
            <Header />
            <div className="min-h-screen bg-slate-50 py-8">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Header */}
                    <div className="text-center mb-8">
                        <h1 className="text-4xl font-bold text-gray-900 mb-2">Development Status</h1>
                        <p className="text-gray-600">System health and build information</p>
                    </div>

                    {/* Overall Status */}
                    <div className={`mb-8 rounded-lg p-6 shadow-lg ${overallStatus === 'healthy' ? 'bg-green-50 border border-green-200' :
                        overallStatus === 'checking' ? 'bg-yellow-50 border border-yellow-200' :
                            'bg-red-50 border border-red-200'
                        }`}>
                        <div className="flex items-center justify-center">
                            <div className="flex items-center space-x-3">
                                {getStatusIcon(overallStatus)}
                                <h2 className={`text-2xl font-semibold ${overallStatus === 'healthy' ? 'text-green-800' :
                                    overallStatus === 'checking' ? 'text-yellow-800' :
                                        'text-red-800'
                                    }`}>
                                    System Status: {overallStatus === 'healthy' ? 'All Systems Operational' :
                                        overallStatus === 'checking' ? 'Checking Systems...' :
                                            'Some Issues Detected'}
                                </h2>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Health Checks */}
                        <div className="bg-white rounded-lg shadow-md p-6">
                            <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                                <svg className="w-6 h-6 mr-2 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                Health Checks
                            </h3>
                            <div className="space-y-4">
                                {healthChecks.map((check, index) => (
                                    <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                                        <div className="flex items-center space-x-3">
                                            {getStatusIcon(check.status)}
                                            <div>
                                                <h4 className="font-medium text-gray-900">{check.name}</h4>
                                                <p className="text-sm text-gray-600">{check.message}</p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(check.status)}`}>
                                                {check.status}
                                            </span>
                                            {check.responseTime && (
                                                <p className="text-xs text-gray-500 mt-1">{check.responseTime}ms</p>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Build Information */}
                        <div className="bg-white rounded-lg shadow-md p-6">
                            <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                                <svg className="w-6 h-6 mr-2 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                </svg>
                                Build Information
                            </h3>
                            {buildInfo && (
                                <div className="space-y-4">
                                    <div className="flex justify-between py-2 border-b border-gray-100">
                                        <span className="text-gray-600">Next.js Version</span>
                                        <span className="font-medium">{buildInfo.nextVersion}</span>
                                    </div>
                                    <div className="flex justify-between py-2 border-b border-gray-100">
                                        <span className="text-gray-600">React Version</span>
                                        <span className="font-medium">{buildInfo.reactVersion}</span>
                                    </div>
                                    <div className="flex justify-between py-2 border-b border-gray-100">
                                        <span className="text-gray-600">Environment</span>
                                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${buildInfo.environment === 'production' ? 'text-green-600 bg-green-100' : 'text-blue-600 bg-blue-100'
                                            }`}>
                                            {buildInfo.environment}
                                        </span>
                                    </div>
                                    <div className="flex justify-between py-2 border-b border-gray-100">
                                        <span className="text-gray-600">Last Check</span>
                                        <span className="font-medium text-sm">{new Date(buildInfo.buildTime).toLocaleString()}</span>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Project Overview */}
                    <div className="mt-8 bg-white rounded-lg shadow-md p-6">
                        <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                            <svg className="w-6 h-6 mr-2 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            Project Overview
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-4">
                                <div className="p-4 bg-blue-50 rounded-lg">
                                    <h4 className="font-semibold text-blue-800 mb-2">🎯 Project Motive</h4>
                                    <p className="text-sm text-blue-700">
                                        Demonstrate modern Next.js 15 patterns with AI integration, showcasing evolution
                                        from traditional data fetching to cutting-edge server components and intelligent features.
                                    </p>
                                </div>
                                <div className="p-4 bg-green-50 rounded-lg">
                                    <h4 className="font-semibold text-green-800 mb-2">✨ Core Functionality</h4>
                                    <p className="text-sm text-green-700">
                                        Multi-pattern data architecture with AI-powered chatbot, performance optimization,
                                        type-safe development, and comprehensive monitoring system.
                                    </p>
                                </div>
                            </div>
                            <div className="space-y-4">
                                <div className="p-4 bg-purple-50 rounded-lg">
                                    <h4 className="font-semibold text-purple-800 mb-2">🚀 Unique Selling Points</h4>
                                    <p className="text-sm text-purple-700">
                                        Educational framework with AI-first approach, comparative analysis of data patterns,
                                        zero-config AI integration, and developer-focused monitoring.
                                    </p>
                                </div>
                                <div className="p-4 bg-orange-50 rounded-lg">
                                    <h4 className="font-semibold text-orange-800 mb-2">🔮 Future Enhancements</h4>
                                    <p className="text-sm text-orange-700">
                                        Advanced AI features, real-time collaboration, PWA capabilities, analytics dashboard,
                                        multi-language support, and microservices architecture.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Major Features */}
                    <div className="mt-8 bg-white rounded-lg shadow-md p-6">
                        <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                            <svg className="w-6 h-6 mr-2 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                            </svg>
                            Major Features & Capabilities
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {[
                                {
                                    name: 'AI Chatbot Integration',
                                    description: 'OpenAI GPT-4o-mini with streaming responses',
                                    status: 'active',
                                    icon: '🤖'
                                },
                                {
                                    name: 'Multi-Pattern Data Fetching',
                                    description: '4 different approaches demonstrated',
                                    status: 'active',
                                    icon: '📊'
                                },
                                {
                                    name: 'Performance Optimization',
                                    description: 'ISR, SSG, and advanced caching',
                                    status: 'active',
                                    icon: '⚡'
                                },
                                {
                                    name: 'TypeScript Integration',
                                    description: 'Full type safety with proper interfaces',
                                    status: 'active',
                                    icon: '🔷'
                                },
                                {
                                    name: 'Responsive Design',
                                    description: 'Mobile-first with Tailwind CSS',
                                    status: 'active',
                                    icon: '📱'
                                },
                                {
                                    name: 'Development Monitoring',
                                    description: 'Real-time health checks and metrics',
                                    status: 'active',
                                    icon: '📈'
                                },
                                {
                                    name: 'Context State Management',
                                    description: 'React Context for global state',
                                    status: 'active',
                                    icon: '🔄'
                                },
                                {
                                    name: 'Production Ready',
                                    description: 'Optimized for Vercel deployment',
                                    status: 'active',
                                    icon: '🚀'
                                },
                                {
                                    name: 'Image Optimization',
                                    description: 'Next.js Image with remote patterns',
                                    status: 'active',
                                    icon: '🖼️'
                                }
                            ].map((feature, index) => (
                                <div key={index} className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                                    <div className="flex items-start space-x-3">
                                        <span className="text-2xl">{feature.icon}</span>
                                        <div className="flex-1">
                                            <h4 className="font-medium text-gray-900 mb-1">{feature.name}</h4>
                                            <p className="text-sm text-gray-600 mb-2">{feature.description}</p>
                                            <span className={`px-2 py-1 text-xs font-medium rounded-full ${feature.status === 'active' ? 'text-green-600 bg-green-100' : 'text-gray-600 bg-gray-100'
                                                }`}>
                                                {feature.status}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Data Fetching Patterns Analysis */}
                    <div className="mt-8 bg-white rounded-lg shadow-md p-6">
                        <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                            <svg className="w-6 h-6 mr-2 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                            </svg>
                            Data Fetching Patterns Comparison
                        </h3>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="border-b border-gray-200">
                                        <th className="text-left py-3 px-4 font-medium text-gray-900">Pattern</th>
                                        <th className="text-center py-3 px-4 font-medium text-gray-900">Route</th>
                                        <th className="text-center py-3 px-4 font-medium text-gray-900">Performance</th>
                                        <th className="text-center py-3 px-4 font-medium text-gray-900">SEO</th>
                                        <th className="text-center py-3 px-4 font-medium text-gray-900">Use Case</th>
                                    </tr>
                                </thead>
                                <tbody className="text-gray-600">
                                    <tr className="border-b border-gray-100">
                                        <td className="py-3 px-4 font-medium">Client-Side API</td>
                                        <td className="text-center py-3 px-4">/ui/ex1</td>
                                        <td className="text-center py-3 px-4">
                                            <span className="px-2 py-1 text-xs bg-yellow-100 text-yellow-800 rounded-full">Medium</span>
                                        </td>
                                        <td className="text-center py-3 px-4">
                                            <span className="px-2 py-1 text-xs bg-red-100 text-red-800 rounded-full">Poor</span>
                                        </td>
                                        <td className="text-center py-3 px-4">Real-time data</td>
                                    </tr>
                                    <tr className="border-b border-gray-100">
                                        <td className="py-3 px-4 font-medium">API Route Handler</td>
                                        <td className="text-center py-3 px-4">/ui/ex2</td>
                                        <td className="text-center py-3 px-4">
                                            <span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full">Good</span>
                                        </td>
                                        <td className="text-center py-3 px-4">
                                            <span className="px-2 py-1 text-xs bg-yellow-100 text-yellow-800 rounded-full">Fair</span>
                                        </td>
                                        <td className="text-center py-3 px-4">Secure processing</td>
                                    </tr>
                                    <tr className="border-b border-gray-100">
                                        <td className="py-3 px-4 font-medium">Client Component</td>
                                        <td className="text-center py-3 px-4">/ui/ex3</td>
                                        <td className="text-center py-3 px-4">
                                            <span className="px-2 py-1 text-xs bg-yellow-100 text-yellow-800 rounded-full">Medium</span>
                                        </td>
                                        <td className="text-center py-3 px-4">
                                            <span className="px-2 py-1 text-xs bg-red-100 text-red-800 rounded-full">Poor</span>
                                        </td>
                                        <td className="text-center py-3 px-4">Interactive UI</td>
                                    </tr>
                                    <tr>
                                        <td className="py-3 px-4 font-medium">Static Generation</td>
                                        <td className="text-center py-3 px-4">/ui/ex4</td>
                                        <td className="text-center py-3 px-4">
                                            <span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full">Excellent</span>
                                        </td>
                                        <td className="text-center py-3 px-4">
                                            <span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full">Perfect</span>
                                        </td>
                                        <td className="text-center py-3 px-4">Static content</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* AI Integration Details */}
                    <div className="mt-8 bg-white rounded-lg shadow-md p-6">
                        <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                            <svg className="w-6 h-6 mr-2 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                            AI Chatbot Integration Details
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-4">
                                <div className="flex items-center justify-between p-3 bg-teal-50 rounded-lg">
                                    <span className="text-sm font-medium text-teal-800">AI Model</span>
                                    <span className="text-sm text-teal-700">OpenAI GPT-4o-mini</span>
                                </div>
                                <div className="flex items-center justify-between p-3 bg-teal-50 rounded-lg">
                                    <span className="text-sm font-medium text-teal-800">Response Type</span>
                                    <span className="text-sm text-teal-700">Streaming</span>
                                </div>
                                <div className="flex items-center justify-between p-3 bg-teal-50 rounded-lg">
                                    <span className="text-sm font-medium text-teal-800">SDK Version</span>
                                    <span className="text-sm text-teal-700">AI SDK 5.0</span>
                                </div>
                                <div className="flex items-center justify-between p-3 bg-teal-50 rounded-lg">
                                    <span className="text-sm font-medium text-teal-800">Integration Type</span>
                                    <span className="text-sm text-teal-700">Native React Hooks</span>
                                </div>
                            </div>
                            <div className="space-y-4">
                                <div className="p-4 border border-teal-200 rounded-lg">
                                    <h4 className="font-medium text-teal-800 mb-2">Key Features</h4>
                                    <ul className="text-sm text-teal-700 space-y-1">
                                        <li>• Real-time streaming responses</li>
                                        <li>• Error handling and retry logic</li>
                                        <li>• Responsive chat interface</li>
                                        <li>• Message history management</li>
                                        <li>• Loading states and indicators</li>
                                        <li>• Mobile-optimized design</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Future Enhancements Roadmap */}
                    <div className="mt-8 bg-white rounded-lg shadow-md p-6">
                        <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                            <svg className="w-6 h-6 mr-2 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                            Future Enhancements Roadmap
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {[
                                {
                                    name: 'Advanced AI Features',
                                    description: 'Image generation, document analysis, multi-modal AI',
                                    priority: 'high',
                                    timeline: 'Q1 2025'
                                },
                                {
                                    name: 'Real-time Collaboration',
                                    description: 'WebSocket integration for live chat features',
                                    priority: 'medium',
                                    timeline: 'Q2 2025'
                                },
                                {
                                    name: 'Progressive Web App',
                                    description: 'Service workers, offline functionality, push notifications',
                                    priority: 'medium',
                                    timeline: 'Q2 2025'
                                },
                                {
                                    name: 'Analytics Dashboard',
                                    description: 'User behavior tracking and AI interaction analytics',
                                    priority: 'high',
                                    timeline: 'Q1 2025'
                                },
                                {
                                    name: 'Multi-language Support',
                                    description: 'i18n with AI-powered translation capabilities',
                                    priority: 'low',
                                    timeline: 'Q3 2025'
                                },
                                {
                                    name: 'Advanced Caching',
                                    description: 'Redis integration for enhanced performance',
                                    priority: 'medium',
                                    timeline: 'Q2 2025'
                                },
                                {
                                    name: 'Microservices Architecture',
                                    description: 'Docker and Kubernetes deployment',
                                    priority: 'low',
                                    timeline: 'Q3 2025'
                                },
                                {
                                    name: 'Comprehensive Testing',
                                    description: 'Unit, integration, E2E, and AI interaction testing',
                                    priority: 'high',
                                    timeline: 'Q1 2025'
                                },
                                {
                                    name: 'Voice Integration',
                                    description: 'Speech-to-text and text-to-speech AI features',
                                    priority: 'medium',
                                    timeline: 'Q2 2025'
                                }
                            ].map((enhancement, index) => (
                                <div key={index} className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                                    <div className="flex items-start justify-between mb-2">
                                        <h4 className="font-medium text-gray-900">{enhancement.name}</h4>
                                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${enhancement.priority === 'high' ? 'text-red-600 bg-red-100' :
                                            enhancement.priority === 'medium' ? 'text-yellow-600 bg-yellow-100' :
                                                'text-green-600 bg-green-100'
                                            }`}>
                                            {enhancement.priority}
                                        </span>
                                    </div>
                                    <p className="text-sm text-gray-600 mb-3">{enhancement.description}</p>
                                    <div className="flex items-center justify-between">
                                        <span className="text-xs text-gray-500">Timeline: {enhancement.timeline}</span>
                                        <span className="text-xs text-purple-600 bg-purple-100 px-2 py-1 rounded-full">
                                            Planned
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Technical Specifications */}
                    <div className="mt-8 bg-white rounded-lg shadow-md p-6">
                        <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                            <svg className="w-6 h-6 mr-2 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            Technical Specifications
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="space-y-3">
                                <h4 className="font-semibold text-gray-800">Frontend Stack</h4>
                                <div className="space-y-2">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-600">Next.js</span>
                                        <span className="font-medium">15.5.7</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-600">React</span>
                                        <span className="font-medium">19.1.0</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-600">TypeScript</span>
                                        <span className="font-medium">5.x</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-600">Tailwind CSS</span>
                                        <span className="font-medium">4.1.13</span>
                                    </div>
                                </div>
                            </div>
                            <div className="space-y-3">
                                <h4 className="font-semibold text-gray-800">AI & Backend</h4>
                                <div className="space-y-2">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-600">Vercel AI SDK</span>
                                        <span className="font-medium">5.0.39</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-600">OpenAI API</span>
                                        <span className="font-medium">GPT-4o-mini</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-600">API Routes</span>
                                        <span className="font-medium">Next.js Native</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-600">Streaming</span>
                                        <span className="font-medium">Server-Sent Events</span>
                                    </div>
                                </div>
                            </div>
                            <div className="space-y-3">
                                <h4 className="font-semibold text-gray-800">Development</h4>
                                <div className="space-y-2">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-600">Build Tool</span>
                                        <span className="font-medium">Turbopack</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-600">Linting</span>
                                        <span className="font-medium">ESLint 9</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-600">Deployment</span>
                                        <span className="font-medium">Vercel</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-600">Monitoring</span>
                                        <span className="font-medium">Custom Dashboard</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="mt-8 bg-white rounded-lg shadow-md p-6">
                        <h3 className="text-xl font-semibold text-gray-900 mb-6">Quick Actions</h3>
                        <div className="flex flex-wrap gap-4">
                            <button
                                onClick={() => window.location.reload()}
                                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                            >
                                Refresh Status
                            </button>
                            <Link
                                href="/ai"
                                className="px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors"
                            >
                                Test AI Chat
                            </Link>
                            <Link
                                href="/ui/ex1"
                                className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                            >
                                View Examples
                            </Link>
                            <Link
                                href="/"
                                className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
                            >
                                Back to Home
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </ThemeProvider>
    );
}