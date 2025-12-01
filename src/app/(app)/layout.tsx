import Footer from '@/components/layout/footer'
import Header from '@/components/layout/header'
import React from 'react'

interface HomeRouteLayoutProps {
    children: React.ReactNode
}
const HomeRouteLayout = ({ children }: HomeRouteLayoutProps) => {
    return (
        <div>
            <Header />
            <main className='grow'>
                {children}
            </main>
            <Footer />
        </div>
    )
}

export default HomeRouteLayout