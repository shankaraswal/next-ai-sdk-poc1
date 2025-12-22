import { ThemeProvider } from '@/app/contexts/CartContext'
import React from 'react'

const Layout = ({ children }: { children: React.ReactNode }) => {
    return (
        <ThemeProvider>{children}</ThemeProvider>
    )
}

export default Layout