// // src/components/layout/Header.tsx
// import { IoSearchOutline } from 'react-icons/io5'
// import { BsChatDots } from 'react-icons/bs'
// import { IoMdNotificationsOutline } from 'react-icons/io'
// import Image from 'next/image'

// export default function Header() {
//   return (
//     <header className="fixed top-3 left-1/2 -translate-x-1/2 w-[1355px] h-[74px] flex items-center justify-between px-8">

//       <div className="flex items-center gap-8">
//          <div className="w-[32.0625px] h-[28.5px] flex items-center justify-center">
//           <Image
//             src="/images/logo.png"
//             alt="Logo"
//             width={32}
//             height={28}
//             className="object-contain"
//           />
//         </div>

//         <div>
//           <h2 className="text-[16px] font-semibold text-gray-900">
//             Welcome Back, Mark
//           </h2>
//           <p className="text-[13px] text-gray-500">
//             <span className="text-gray-400">Overview</span>
//             <span className="mx-2 text-gray-300">/</span>
//             <span className="font-medium text-gray-700">Athlete Program Dashboard</span>
//           </p>
//         </div>
//       </div>


//       <div className="flex items-center gap-4">
//         <div className="relative">
//           <IoSearchOutline className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-[18px]" />
//           <input
//             type="text"
//             placeholder="Search"
//             className="w-[260px] h-[42px] pl-11 pr-4 bg-[#F5F8FA] rounded-full text-[14px] text-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400/30"
//           />
//         </div>


//         <div className="w-[1px] h-8 bg-gray-200"></div>

//         <button className="w-9 h-9 flex items-center justify-center bg-[#F5F8FA] hover:bg-gray-200 rounded-full transition-colors">
//           <BsChatDots className="text-gray-600 text-[18px]" />
//         </button>


//         <button className="relative w-9 h-9 flex items-center justify-center bg-[#F5F8FA] hover:bg-gray-200 rounded-full transition-colors">
//           <IoMdNotificationsOutline className="text-gray-600 text-[20px]" />
//           <span className="absolute top-1 right-1 w-[6px] h-[6px] bg-red-500 rounded-full border border-white" />
//         </button>

//         {/* Profile Avatar */}
//         <button className="relative w-10 h-10 rounded-full overflow-hidden ring-2 ring-blue-500 hover:ring-blue-600 transition-all">
//           <Image
//             src="/images/avater.png"
//             alt="Profile"
//             width={40}
//             height={40}
//             className="object-cover"
//           />
//         </button>
//       </div>
//     </header>
//   )
// }



// src/components/layout/Header.tsx
import { IoSearchOutline } from 'react-icons/io5'
import { BsChatDots } from 'react-icons/bs'
import { IoMdNotificationsOutline } from 'react-icons/io'
import Image from 'next/image'

export default function Header() {
  return (
    <header className="w-[1355px] h-[74px]  flex items-center justify-between px-8">
      <div className="flex items-center gap-8">
        {/* Logo */}
        <div className="w-[32.0625px] h-[28.5px] flex items-center justify-center">
          <Image
            src="/images/logo.png"
            alt="Logo"
            width={32}
            height={28}
            className="object-contain"
          />
        </div>

        <div>
          <h2 className="text-[15px] font-semibold text-gray-900">
            Welcome Back, Mark
          </h2>
          <p className="text-[13px] text-gray-500">
            <span className="text-gray-400">Overview</span>
            <span className="mx-2 text-gray-300">|</span>
            <span className="font-medium text-gray-700">Athlete Program Dashboard</span>
          </p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative">
          <IoSearchOutline className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-[18px]" />
          <input
            type="text"
            placeholder="Search"
            className="w-[260px] h-[42px] pl-11 pr-4 bg-[#F5F8FA] rounded-full text-[14px] text-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400/30"
          />
        </div>

        <div className="w-[1px] h-8 bg-gray-200"></div>
        <button className="w-9 h-9 flex items-center justify-center bg-[#F5F8FA] hover:bg-gray-200 rounded-full transition-colors">
          <BsChatDots className="text-gray-600 text-[18px]" />
        </button>

        <button className="relative w-9 h-9 flex items-center justify-center bg-[#F5F8FA] hover:bg-gray-200 rounded-full transition-colors">
          <IoMdNotificationsOutline className="text-gray-600 text-[20px]" />
          <span className="absolute top-1 right-1 w-[6px] h-[6px] bg-red-500 rounded-full border border-white" />
        </button>

        <button className="relative w-10 h-10 rounded-full overflow-hidden ring-2 ring-blue-500 hover:ring-blue-600 transition-all">
          <Image
            src="/images/avater.png"
            alt="Profile"
            width={40}
            height={40}
            className="object-cover"
          />
        </button>
      </div>
    </header>
  )
}