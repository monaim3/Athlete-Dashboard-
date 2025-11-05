// src/components/sections/ContentSections.tsx
import Image from 'next/image'
import { BsCalendar3 } from 'react-icons/bs'
import { IoPlayCircle } from 'react-icons/io5'
import { RiEqualizerLine } from 'react-icons/ri'

export default function ContentSections() {
  const continueItems = [
    {
      image: '/images/video1.png',
      title: 'Review Approach Feedback',
      progress: 70,
      progressColor: 'bg-blue-500',
      dueText: 'Due Today',
    },
    {
      image: '/images/video2.png',
      title: 'Review Ghost Rush Technique feedback',
      progress: 0,
      progressColor: 'bg-blue-500',
      dueText: 'Due Tomorrow',
    },
    {
      image: '/images/video3.png',
      title: 'Film Breakdown: Elite Pass Rush',
      progress: 70,
      progressColor: 'bg-orange-400',
      dueText: 'Due To',
    },
  ]

  const recentActivities = [
    {
      coach: 'Coach Bronson',
      action: 'added a task',
      description: 'Check the itinerary for optimization suggestions.',
      time: '1min ago',
      image: '/images/Activity-icon-1.png',
      iconBg: 'bg-blue-50',
      iconColor: 'text-blue-500',
      hasBg: true,
    },
    {
      coach: 'Coach Johnny',
      action: 'gave feedback on your submission',
      description: null,
      time: '1min ago',
      image: '/images/Activity-icon-2.png',
      iconBg: 'bg-blue-50',
      iconColor: 'text-blue-500',
      hasButton: true,
      hasBg: false,
    },
    {
      coach: 'Coach Sarah',
      action: 'replied to your comment',
      description: 'Check the itinerary for optimization suggestions.',
      time: '1min ago',
      image: '/images/Activity-icon-1.png',
      iconBg: 'bg-blue-50',
      iconColor: 'text-blue-500',
      hasBg: false,
    },
  ]

  return (
    <div className="ml-[100px] mt-8 flex gap-6 w-[1220px]">
      {/* Continue Where You Left off Section */}
      <div className="w-[750px]">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-[20px] font-bold text-gray-900">
            Continue Where You Left off
          </h2>
          <button className="px-6 py-2.5 bg-linear-to-b from-[#5C8FF7] to-[#276AEE] text-white text-[14px] font-semibold rounded-full hover:shadow-lg transition-all">
            View More
          </button>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-3 gap-5">
          {continueItems.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              {/* Video Thumbnail */}
              <div className="relative h-[140px] bg-gray-200">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover"
                />
                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <IoPlayCircle className="text-white text-[56px] opacity-90 drop-shadow-lg" />
                </div>
              </div>

              {/* Card Content */}
              <div className="p-4">
                <h3 className="text-[14px] font-semibold text-gray-900 mb-3 line-clamp-2 min-h-[40px]">
                  {item.title}
                </h3>

                {/* Progress Bar */}
                <div className="mb-3">
                  <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${item.progressColor} rounded-full transition-all`}
                      style={{ width: `${item.progress}%` }}
                    ></div>
                  </div>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between text-[12px]">
                  <div className="flex items-center gap-1.5 text-blue-600 font-semibold">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    <span>{item.progress}% Complete</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-gray-500">
                    <BsCalendar3 className="text-[13px]" />
                    <span>{item.dueText}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Activity Section */}
      <div className="flex-1 border border-white rounded-2xl p-2 shadow-sm  transition-shadow">
        {/* Header */}
        <div className="flex items-center justify-between mb-6 ">
          <div className="flex items-center gap-2">
            <h2 className="text-[20px] font-bold text-gray-900">Recent Activity</h2>
            <span className="flex items-center gap-1.5 px-2.5 py-1 bg-red-50 text-red-600 text-[11px] font-bold rounded-full">
              <span className="w-1.5 h-1.5 bg-red-600 rounded-full animate-pulse"></span>
              LIVE
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button className="w-9 h-9 flex items-center justify-center text-gray-400 hover:bg-gray-100 rounded-lg transition-colors">
              <RiEqualizerLine className="text-[20px]" />
            </button>
            <button className="px-6 py-2.5 bg-linear-to-b from-[#5C8FF7] to-[#276AEE] text-white text-[14px] font-semibold rounded-full hover:shadow-lg transition-all">
              View More
            </button>
          </div>
        </div>

        {/* Activity List - Transparent Background */}
        <div className="space-y-4 ">
          {recentActivities.map((activity, index) => (
            <div
              key={index}
              className={`flex gap-4 p-5 rounded-2xl transition-all ${
                activity.hasBg ? 'bg-[#F0F4FF]' : 'bg-transparent'
              }`}
            >
              {/* Icon */}
              <div className={`relative w-6 h-6  rounded-full ${activity.iconBg} ${activity.iconColor} rounded-lg flex items-center justify-center flex-shrink-0  font-bold`}>
                <Image
                  src={activity.image}
                  alt={activity.coach }
                  fill
                  className="object-cover"
                />
              </div>

              {/* Content */}
              <div className="flex-1">
                <div className="flex items-start justify-between mb-1">
                  <p className="text-[14px] text-gray-900">
                    <span className="font-semibold">{activity.coach}</span>{' '}
                    <span className="text-gray-600">{activity.action}</span>
                  </p>
                  <span className="text-[12px] text-blue-500 font-medium whitespace-nowrap ml-2">
                    {activity.time}
                  </span>
                </div>

                {activity.description && (
                  <p className="text-[13px] text-gray-500 mb-2">
                    {activity.description}
                  </p>
                )}

                {activity.hasButton && (
                  <button className="mt-2 px-5 py-2 bg-linear-to-b from-[#5C8FF7] to-[#276AEE] text-white text-[13px] font-semibold  rounded-full hover:shadow-lg  transition-all">
                    View Feedback
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}