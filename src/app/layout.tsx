// import type { Metadata } from 'next'
// import { Inter } from 'next/font/google'
// import './globals.css'
// import Header from '@/components/layout/Header'
// import Sidebar from '@/components/layout/Sidebar'

// const inter = Inter({ subsets: ['latin'] })

// export const metadata: Metadata = {
//   title: 'Athlete Program Dashboard',
//   description: 'Professional athlete management platform',
// }

// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode
// }) {
//   return (
//     <html lang="en">
//       <body className={`${inter.className} bg-[#E7F2F5] antialiased`}>
//         <div className="min-h-screen w-[1440px] mx-auto relative">
//           <Header />
          
//           <Sidebar />
    
//           <main className="relative">
//             {children}
//           </main>
//         </div>
//       </body>
//     </html>
//   )
// }


// src/app/layout.tsx
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/layout/Header'
import Sidebar from '@/components/layout/Sidebar'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Athlete Program Dashboard',
  description: 'Professional athlete management platform',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-[#E7F2F5] antialiased`}>
        {/* Main Container - 1440px width, centered */}
        <div className="min-h-screen w-[1440px] mx-auto relative">
          {/* Header - Positioned relative to container */}
          <div className="mt-3 left-[37px]">
            <Header />
          </div>
          
          {/* Sidebar - Positioned relative to container */}
          <Sidebar />
          
          {/* Main Content Area */}
          <main className="relative">
            {children}
          </main>
        </div>
      </body>
    </html>
  )
}