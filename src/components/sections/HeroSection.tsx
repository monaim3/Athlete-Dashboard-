import Image from 'next/image'
import { IoFlameSharp } from 'react-icons/io5'
import { IoPersonOutline } from 'react-icons/io5'
import { BsTrophy } from 'react-icons/bs'
import { FiTrendingUp } from 'react-icons/fi'

export default function HeroSection() {
  const weekDays = [
    { day: 'M', active: true },
    { day: 'T', active: true },
    { day: 'W', active: true },
    { day: 'T', active: true },
    { day: 'F', active: false, date: 23 },
    { day: 'S', active: false, date: 24 },
    { day: 'S', active: false, date: 25 },
  ]

  return (
    <section className="ml-[100px] mt-12 w-[1220px] h-[427px] relative rounded-[24px] overflow-hidden bg-black shadow-xl">
      <div className="absolute inset-0">
        <Image
          src="/images/hero-banner.png"
          alt="QB Training"
          fill
          className="object-cover opacity-80"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent"></div>
      </div>

      <div className="relative z-10 h-full flex flex-col justify-between p-6">
        <h1 className="text-white text-[48px] font-bold leading-tight">
          The QB Fundamentals
        </h1>

        <div className="flex items-end justify-between">
          <div className="flex gap-1 ">
              <div className='flex justify-between gap-4 items-center bg-white/95 backdrop-blur-sm rounded-2xl px-4 py-2 min-w-[100px]'>
                 <div className="flex items-center gap-2 mb-2">
                <IoPersonOutline className="text-gray-500 text-[18px]" />
                
              </div>
            <div className="">
           
              <div className="">
                <span className="text-gray-500 text-[13px] font-medium">Total Athletes</span>
               <div className='flex items-baseline gap-2'>
                 <span className="text-[20px] font-bold text-gray-900">65</span>
                <span className="text-green-500 text-[14px] font-semibold flex items-center gap-1">
                  +12 <FiTrendingUp className="text-[12px]" />
                </span>
               </div>
              </div>
            </div>
              </div>
       
            <div className="flex justify-between gap-4 items-center bg-white/95 backdrop-blur-sm rounded-2xl  px-4 py-2 min-w-[180px]">
            <div className="flex items-center gap-2 mb-2">
                <BsTrophy className="text-gray-500 text-[18px]" />
            </div>
            <div className="">
                <div className="">
                <span className="text-gray-500 text-[13px] font-medium">Projected Ranking</span>
                <div className="flex items-baseline gap-2">
                    <span className="text-[20px] font-bold text-gray-900">#5</span>
                </div>
                </div>
            </div>
            </div>

            <div className="flex justify-between gap-4 items-center bg-white/95 backdrop-blur-sm rounded-2xl  px-4 py-2 min-w-[260px]">
              <div className="mb-2">
                <span className="text-gray-900 text-[15px] font-semibold">Consistency Score</span>
                <p className="text-gray-500 text-[11px]">last 30 days</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="relative w-16 h-16">
                  {/* Circular Progress - 65% */}
                  <svg className="w-16 h-16 transform -rotate-90">
                    <circle
                      cx="32"
                      cy="32"
                      r="28"
                      stroke="#E5E7EB"
                      strokeWidth="6"
                      fill="none"
                    />
                    <circle
                      cx="32"
                      cy="32"
                      r="28"
                      stroke="#3B82F6"
                      strokeWidth="6"
                      fill="none"
                      strokeDasharray={`${28 * 2 * Math.PI}`}
                      strokeDashoffset={`${28 * 2 * Math.PI * (1 - 0.65)}`}
                      strokeLinecap="round"
                    />
                  </svg>
                  <span className="absolute inset-0 flex items-center justify-center text-[14px] font-bold text-gray-900">
                    65%
                  </span>
                </div>
              </div>
            </div>

            <div className="flex justify-between gap-4 items-center bg-white/95 backdrop-blur-sm rounded-2xl  px-4 py-2 min-w-[200px]">
              <div className="mb-2">
                <span className="text-gray-900 text-[15px] font-semibold">Weekly Progress</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="relative w-16 h-16">
                  {/* Circular Progress - 35% */}
                  <svg className="w-16 h-16 transform -rotate-90">
                    <circle
                      cx="32"
                      cy="32"
                      r="28"
                      stroke="#E5E7EB"
                      strokeWidth="6"
                      fill="none"
                    />
                    <circle
                      cx="32"
                      cy="32"
                      r="28"
                      stroke="#10B981"
                      strokeWidth="6"
                      fill="none"
                      strokeDasharray={`${28 * 2 * Math.PI}`}
                      strokeDashoffset={`${28 * 2 * Math.PI * (1 - 0.35)}`}
                      strokeLinecap="round"
                    />
                  </svg>
                  <span className="absolute inset-0 flex items-center justify-center text-[14px] font-bold text-gray-900">
                    35%
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute top-50 right-5 bg-white/95 backdrop-blur-sm rounded-2xl px-6 py-4 min-w-[220px]">
            <div className="flex items-center justify-between mb-3">
              <span className="text-gray-700 text-[14px] font-medium">Active Streak</span>
              <div className="flex items-center gap-2 bg-gradient-to-r from-orange-400 to-orange-500 text-white px-3 py-1 rounded-full text-[13px] font-semibold">
                Hot Streak <IoFlameSharp className="text-[16px]" />
              </div>
            </div>
            <div className="mb-2">
              <h3 className="text-[36px] font-bold text-gray-900">12 Days</h3>
              <p className="text-gray-500 text-[12px]">Next milestone: 15 days</p>
            </div>
            <div className="flex gap-2 mt-4">
              {weekDays.map((item, index) => (
                <div key={index} className="flex flex-col items-center gap-1">
                  <span className="text-gray-500 text-[11px] font-medium">{item.day}</span>
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center text-[12px] font-semibold ${
                      item.active
                        ? 'bg-blue-500 text-white'
                        : 'bg-gray-100 text-gray-400'
                    }`}
                  >
                    {item.active ? '✓' : item.date}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}