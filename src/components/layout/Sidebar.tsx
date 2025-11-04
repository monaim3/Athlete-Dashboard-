// import { BsGrid3X3Gap } from 'react-icons/bs'
// import { PiGraduationCap } from 'react-icons/pi'
// import { HiOutlineSpeakerphone } from 'react-icons/hi'
// import { TbChartBar } from 'react-icons/tb'
// import { BsChatDots } from 'react-icons/bs'
// import { IoPersonOutline } from 'react-icons/io5'
// import { HiOutlineCalendar } from 'react-icons/hi'
// import { FiTrendingUp } from 'react-icons/fi'
// import { IoCloudUploadOutline } from 'react-icons/io5'
// import { IoSettingsOutline } from 'react-icons/io5'

// export default function Sidebar() {
//   const navItems = [
//     { icon: BsGrid3X3Gap, active: true },
//     { icon: PiGraduationCap, active: false },
//     { icon: HiOutlineSpeakerphone, active: false },
//     { icon: TbChartBar, active: false },
//     { icon: BsChatDots, active: false },
//     { icon: IoPersonOutline, active: false },
//     { icon: HiOutlineCalendar, active: false },
//     { icon: FiTrendingUp, active: false },
//   ]

//   return (
//     <aside className="fixed left-[300px] right-[50px] top-[118px] w-[72px] h-[848px] bg-white rounded-2xl shadow-sm flex flex-col items-center py-6">
//       {/* Navigation Items */}
//       <nav className="flex flex-col items-center gap-2 flex-1">
//         {navItems.map((item, index) => {
//           const Icon = item.icon
//           return (
//             <button
//               key={index}
//               className={`w-12 h-12 flex items-center justify-center rounded-xl transition-all ${
//                 item.active
//                   ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/30'
//                   : 'text-gray-500 hover:bg-gray-100'
//               }`}
//             >
//               <Icon className="text-[22px]" />
//             </button>
//           )
//         })}
//       </nav>

//       {/* Divider */}
//       <div className="w-10 h-[1px] bg-gray-200 my-4"></div>

//       {/* Bottom Icons */}
//       <div className="flex flex-col items-center gap-2">
//         <button className="w-12 h-12 flex items-center justify-center rounded-xl text-gray-500 hover:bg-gray-100 transition-all">
//           <IoCloudUploadOutline className="text-[22px]" />
//         </button>
//         <button className="w-12 h-12 flex items-center justify-center rounded-xl text-gray-500 hover:bg-gray-100 transition-all">
//           <IoSettingsOutline className="text-[22px]" />
//         </button>
//       </div>
//     </aside>
//   )
// }


// src/components/layout/Sidebar.tsx
import { BsGrid3X3Gap } from 'react-icons/bs'
import { PiGraduationCap } from 'react-icons/pi'
import { HiOutlineSpeakerphone } from 'react-icons/hi'
import { TbChartBar } from 'react-icons/tb'
import { BsChatDots } from 'react-icons/bs'
import { IoPersonOutline } from 'react-icons/io5'
import { HiOutlineCalendar } from 'react-icons/hi'
import { FiTrendingUp } from 'react-icons/fi'
import { IoCloudUploadOutline } from 'react-icons/io5'
import { IoSettingsOutline } from 'react-icons/io5'

export default function Sidebar() {
  const navItems = [
    { icon: BsGrid3X3Gap, active: true },
    { icon: PiGraduationCap, active: false },
    { icon: HiOutlineSpeakerphone, active: false },
    { icon: TbChartBar, active: false },
    { icon: BsChatDots, active: false },
    { icon: IoPersonOutline, active: false },
    { icon: HiOutlineCalendar, active: false },
    { icon: FiTrendingUp, active: false },
  ]

  return (
<aside className="absolute left-2.5 top-[118px] w-[72px] h-[848px] border-[1px] border-white rounded-2xl shadow-sm flex flex-col items-center py-6 ">
      {/* Navigation Items */}
      <nav className="flex flex-col items-center gap-2 flex-1">
        {navItems.map((item, index) => {
          const Icon = item.icon
          return (
            <button
              key={index}
              className={`w-12 h-12 flex items-center justify-center rounded-xl transition-all ${
                item.active
                  ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/30'
                  : 'text-gray-500 hover:bg-gray-100'
              }`}
            >
              <Icon className="text-[22px]" />
            </button>
          )
        })}
      </nav>
      <div className="w-10 h-[1px] bg-gray-200 my-4"></div>

      <div className="flex flex-col items-center gap-2">
        <button className="w-12 h-12 flex items-center justify-center rounded-xl text-gray-500 hover:bg-gray-100 transition-all">
          <IoCloudUploadOutline className="text-[22px]" />
        </button>
        <button className="w-12 h-12 flex items-center justify-center rounded-xl text-gray-500 hover:bg-gray-100 transition-all">
          <IoSettingsOutline className="text-[22px]" />
        </button>
      </div>
    </aside>
  )
}