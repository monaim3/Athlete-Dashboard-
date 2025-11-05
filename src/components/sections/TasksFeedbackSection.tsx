import Image from 'next/image'
import { AiOutlineCalendar, AiOutlineClockCircle } from 'react-icons/ai'
import { IoCheckmarkCircle } from 'react-icons/io5'
import { BsCircleFill } from 'react-icons/bs'
import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa'

export default function TasksFeedbackSection() {
  const weekDays = [
    { day: 'Sun', date: '3/21' },
    { day: 'Mon', date: '3/22' },
    { day: 'Tue', date: '3/23',highlighted: true },
    { day: 'Wed', date: '3/24',highlighted: true  },
    { day: 'Thu', date: '3/25',  },
    { day: 'Fri', date: '3/26', },
    { day: 'Sat', date: '3/27' },
  ]

  const tasks = [
    {
      title: 'Linebacker Drills',
      badge: 'Video Submission Required',
      team: 'Hawaii Trench Warriors',
      teamColor: 'bg-blue-500',
      status: 'due',
      dueText: 'Due Today',
      buttonText: 'Upload',
      buttonGradient: true,
    },
    {
      title: 'University Of Oregon Virtual Camp',
      badge: 'Live',
      badgeColor: 'bg-red-500',
      team: 'Hawaii Trench Warriors',
      teamColor: 'bg-blue-500',
      status: 'time',
      timeText: '5:30 pm',
      buttonText: 'Remind Me',
      buttonGradient: true,
    },
    {
      title: 'QB Fundamentals',
      team: 'Hawaii Trench Warriors',
      teamColor: 'bg-blue-500',
      status: 'complete',
      completeText: 'Complete',
      buttonText: 'Done',
      buttonBg: 'bg-gray-300',
    },
    {
      title: 'Practice Reading Offense Quiz',
      team: 'Hawaii Trench Warriors',
      teamColor: 'bg-blue-500',
      status: 'days',
      daysText: '3 days left',
      buttonText: 'Start',
      buttonGradient: true,
    },
  ]

  const feedbacks = [
    {
      coach: 'Coach Sarah',
      time: '2h ago',
      avatar: '/images/coach1.png',
      rating: 3.5,
      message:
        "Great progress on your strength training! 💪 Stay consistent and keep challenging yourself. You're getting stronger every day — keep pushing! 🚀",
    },
    {
      coach: 'Coach Sarah',
      time: '3h ago',
      avatar: '/images/coach2.png',
      rating: 3.5,
      message:
        "Your squat form is looking much better!💎 Stay focused on technique each rep. Keep it up—you're building real strength! 🔥",
    },
    {
      coach: 'Coach Sarah',
      time: '4h ago',
      avatar: '/images/coach3.png',
      rating: 3.5,
      message:
        "Solid improvement on your squat technique! Each rep looks more confident. Keep driving forward—you're doing great! 🚀",
    },
  ]

  const renderStars = (rating: number) => {
    const stars = []
    const fullStars = Math.floor(rating)
    const hasHalfStar = rating % 1 !== 0

    for (let i = 0; i < fullStars; i++) {
      stars.push(<FaStar key={`full-${i}`} className="text-orange-400" />)
    }
    if (hasHalfStar) {
      stars.push(<FaStarHalfAlt key="half" className="text-orange-400" />)
    }
    const emptyStars = 5 - Math.ceil(rating)
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<FaRegStar key={`empty-${i}`} className="text-orange-400" />)
    }
    return stars
  }

  return (
    <div className="ml-[120px] mt-8 flex gap-6 w-[1220px]">
      {/* Today's Tasks Section */}
      <div className="w-[750px]">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-[20px] font-bold text-gray-900">Todays tasks</h2>
          <button className="px-6 py-2.5 bg-gradient-to-b from-[#5C8FF7] to-[#276AEE] text-white text-[14px] font-semibold rounded-full hover:shadow-lg transition-all">
            View Entire Schedule
          </button>
        </div>

        {/* Week Calendar */}
        <div className="backdrop-blur-md bg-white/20 border border-white/30 rounded-2xl p-6 mb-6 shadow-sm">
          <div className="grid grid-cols-7 gap-3">
            {weekDays.map((day, index) => (
              <div
                key={index}
                className={`text-center p-3 rounded-xl transition-all ${
                  day.highlighted
                    ? 'bg-blue-50 border border-blue-200'
                    : 'bg-transparent'
                }`}
              >
                <div className="text-[13px] font-semibold text-gray-900 mb-1">
                  {day.day}
                </div>
                <div className="text-[12px] text-gray-500">{day.date}</div>
                {day.highlighted && (
                  <div className="mt-2 flex justify-center gap-1">
                    <span className="text-yellow-400 text-[10px]">⭐</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Tasks List */}
        <div className="space-y-4">
          {tasks.map((task, index) => (
            <div
              key={index}
              className="rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow backdrop-blur-md bg-white/20 border border-white/30"
            >
              <div className="flex items-center justify-between">
                {/* Left Side */}
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <h3 className="text-[15px] font-bold text-gray-900">
                      {task.title}
                    </h3>
                    {task.badge && (
                      <span
                        className={`px-3 py-1 text-[11px] font-semibold rounded-full ${
                          task.badgeColor
                            ? `${task.badgeColor} text-white`
                            : 'bg-gray-100 text-gray-600'
                        }`}
                      >
                        {task.badge}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-[13px] text-gray-600">
                    <BsCircleFill className={`text-[8px] ${task.teamColor}`} />
                    <span>{task.team}</span>
                  </div>
                </div>

                {/* Right Side - Status & Button */}
                <div className="flex items-center gap-4">
                  {/* Status */}
                  {task.status === 'due' && (
                    <div className="flex items-center gap-2 text-[13px] text-gray-600">
                      <AiOutlineCalendar className="text-[16px]" />
                      <span>{task.dueText}</span>
                    </div>
                  )}
                  {task.status === 'time' && (
                    <div className="flex items-center gap-2 text-[13px] text-gray-600">
                      <AiOutlineClockCircle className="text-[16px]" />
                      <span>{task.timeText}</span>
                    </div>
                  )}
                  {task.status === 'complete' && (
                    <div className="flex items-center gap-2 text-[13px] text-green-600">
                      <IoCheckmarkCircle className="text-[18px]" />
                      <span className="font-semibold">{task.completeText}</span>
                    </div>
                  )}
                  {task.status === 'days' && (
                    <div className="flex items-center gap-2 text-[13px] text-gray-600">
                      <AiOutlineCalendar className="text-[16px]" />
                      <span>{task.daysText}</span>
                    </div>
                  )}

                  {/* Action Button */}
                  <button
                    className={`px-5 py-2 text-[13px] font-semibold rounded-full transition-all ${
                      task.buttonGradient
                        ? 'bg-gradient-to-b from-[#5C8FF7] to-[#276AEE] text-white hover:shadow-lg'
                        : `${task.buttonBg} text-gray-600`
                    }`}
                  >
                    {task.buttonText}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Coach Feedback Section */}
      <div className="flex-1">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-[20px] font-bold text-gray-900">Coach Feedback</h2>
          <button className="px-6 py-2.5 bg-gradient-to-b from-[#5C8FF7] to-[#276AEE] text-white text-[14px] font-semibold rounded-full hover:shadow-lg transition-all">
            View More
          </button>
        </div>

        {/* Feedback Cards */}
        <div className="space-y-4">
          {feedbacks.map((feedback, index) => (
            <div
              key={index}
              className="backdrop-blur-md bg-white/20 border border-white/30  rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-200">
                    <Image
                      src={feedback.avatar}
                      alt={feedback.coach}
                      width={48}
                      height={48}
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="text-[14px] font-bold text-gray-900">
                      {feedback.coach}
                    </h4>
                    <p className="text-[12px] text-gray-500">{feedback.time}</p>
                  </div>
                </div>
                {/* Star Rating */}
                <div className="flex gap-0.5 text-[16px]">
                  {renderStars(feedback.rating)}
                </div>
              </div>

              {/* Message */}
              <p className="text-[13px] text-gray-700 leading-relaxed">
                {feedback.message}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}