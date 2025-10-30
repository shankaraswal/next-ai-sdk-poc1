import { ThemeProvider } from '@/app/contexts/CartContext'
import React from 'react'

const Layout = ({ children }: any) => {
    return (
        <ThemeProvider>{children}</ThemeProvider>
    )
}

export default Layout