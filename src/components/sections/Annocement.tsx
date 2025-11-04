import React from 'react';
import { FiHeart, FiMessageCircle, FiMoreVertical, FiVideo, FiCalendar, FiShare2 } from 'react-icons/fi';

interface LeaderboardEntry {
  rank: number;
  name: string;
  score: number;
  color: string;
  image: string;
}

const Announcement: React.FC = () => {
  const leaderboardData: LeaderboardEntry[] = [
    { rank: 4, name: 'Jane Cooper', score: 210, color: 'bg-red-500', image: 'images/p1.png' },
    { rank: 5, name: 'Ronald Richards', score: 197, color: 'bg-teal-500' , image: 'images/p2.png'},
    { rank: 6, name: 'Marvin McKinney', score: 185, color: 'bg-gray-700', image: 'images/p3.png' },
    { rank: 7, name: 'Kristin Watson', score: 184, color: 'bg-blue-600', image: 'images/p4.png' },
    { rank: 8, name: 'Esther Howard', score: 172, color: 'bg-purple-600', image: 'images/p5.png' },
  ];

  return (
    <div className="ml-[100px] mt-12 p-4 md:p-8 w-[1280px]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className='flex justify-between items-center'>
            <h5 className="text-base font-bold text-gray-900">Announcements Preview</h5>
             <button className="mt-2 px-5 py-2 bg-linear-to-b from-[#5C8FF7] to-[#276AEE] text-white text-[13px] font-semibold  rounded-full hover:shadow-lg  transition-all">
                    View More
                  </button>
          </div>
          <div className="bg-white/70 backdrop-blur-xl rounded-3xl shadow-lg border border-white/20 overflow-hidden">
            {/* Post Header */}

            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src="images/profile.png"
                  alt="Sam Guy"
                  className="w-10 h-10 rounded-full"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-gray-900">Sam Guy</span>
                    <span className="text-gray-500 text-sm">@samguy</span>
                  </div>
                  <span className="text-gray-500 text-xs">6 hour ago</span>
                </div>
              </div>
              <button className="p-2 hover:bg-gray-100 rounded-full transition">
                <FiMoreVertical className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            {/* Post Content */}
            <div className="px-4 pb-3">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Live video session</h3>
              <p className="text-gray-600 text-sm">
                <span className="text-blue-600 font-medium">COACH GOREAH</span> &{' '}
                <span className="text-blue-600 font-medium">COACH MCCULLUM</span> Live video session
              </p>
            </div>

            {/* Video Thumbnail */}
            <div className="px-4 pb-4">
              <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-gray-800 to-gray-900">
                <img
                  src="images/postimg.png"
                  className="w-full h-64 object-cover opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        
              </div>
            </div>

            {/* Post Actions */}
            <div className="px-4 pb-4 flex items-center gap-4">
              <button className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-full font-medium hover:bg-red-600 transition">
                <FiVideo className="w-4 h-4" />
                JOIN LIVE
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm text-blue-600 rounded-full font-medium border border-blue-200 hover:bg-blue-50 transition">
                <FiCalendar className="w-4 h-4" />
                RSVP to Practice
              </button>
            </div>

            {/* Engagement Stats */}
            <div className="px-4 pb-4 flex items-center gap-6 text-gray-600 text-sm">
              <div className="flex items-center gap-2">
                <FiHeart className="w-5 h-5 text-red-500 fill-red-500" />
                <span>2K Likes</span>
              </div>
              <div className="flex items-center gap-2">
                <FiMessageCircle className="w-5 h-5" />
                <span>54 Replies</span>
              </div>
            </div>
          </div>

          {/* Casual Ride Post */}
          <div className="bg-white/70 backdrop-blur-xl rounded-3xl shadow-lg border border-white/20 overflow-hidden">
            {/* Post Header */}
            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src="images/profile2.png"
                  alt="Sam Guy"
                  className="w-10 h-10 rounded-full"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-gray-900">Sam Guy</span>
                    <span className="text-gray-500 text-sm">@samguy</span>
                  </div>
                  <span className="text-gray-500 text-xs">8 hour ago</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-2 hover:bg-gray-100 rounded-full transition">
                  <FiShare2 className="w-5 h-5 text-blue-600" />
                </button>
                <button className="p-2 hover:bg-gray-100 rounded-full transition">
                  <FiMoreVertical className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </div>

            {/* Post Content */}
            <div className="px-4 pb-3">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Casual Ride!</h3>
              <p className="text-gray-600 text-sm mb-3">
                Join us for our Friday morning casual bike ride around central park! We will meet you all @6AM EST
              </p>
              <p className="text-gray-600 text-sm">near Great Lawn Softball Field 7!</p>
            </div>

            {/* Map */}
            <div className="px-4 pb-4">
              <div className="relative rounded-2xl overflow-hidden h-48 bg-gradient-to-br from-teal-100 to-blue-100">
                <img
                  src="images/map.png"
                  alt="Map"
                  className="w-full h-full object-cover opacity-80"
                />
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center shadow-lg">
                    <div className="w-3 h-3 bg-white rounded-full" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Leaderboard */}
    <div className="space-y-6">
       <div className='flex justify-between items-center'>
            <h5 className="text-base font-bold text-gray-900">Leaderboard</h5>
             <button className="mt-2 px-5 py-2 bg-linear-to-b from-[#5C8FF7] to-[#276AEE] text-white text-[13px] font-semibold  rounded-full hover:shadow-lg  transition-all">
                    View More
                  </button>
          </div>
  <div 
    className="relative bg-cover bg-bottom rounded-3xl p-6 "
    style={{ backgroundImage: "url('images/leaderboardbg.png')" }}
  >
    <div className="absolute rounded-3xl"></div>
    
    <div className="relative z-10">
      <div className="text-right mb-4">
        <span className="text-white font-medium bg-black/30 px-3 py-1 rounded-full">Jan 2025</span>
      </div>

      <div className="flex items-end justify-center gap-3 mb-6">

        <div className="flex flex-col items-center">
          <div className="relative">
            <div className="w-20 h-24 bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl shadow-lg flex flex-col items-center justify-center border-2 border-white/50 backdrop-blur-sm">
              <img
                src="images/player1.png"
                alt="Cameron C"
                className="w-12 h-12 rounded-xl mb-1"
              />
              <span className="text-xs text-gray-600 font-medium">293</span>
            </div>
            <div className="absolute -top-2 -right-2 w-6 h-6 bg-gray-300 rounded-full flex items-center justify-center text-xs font-bold text-gray-700 border-2 border-white shadow">
              2
            </div>
          </div>
          <span className="text-xs text-gray-700 mt-2 font-medium">Cameron C.</span>
        </div>

        <div className="flex flex-col items-center -mt-4">
          <div className="relative">
            <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-[15px] border-l-transparent border-r-[15px] border-r-transparent border-b-[20px] border-b-yellow-400"></div>
            
            <div className="w-24 h-32  rounded-2xl shadow-xl flex flex-col items-center justify-center border-4 border-white/50 backdrop-blur-sm relative overflow-hidden">

              <div className="absolute top-0 left-0 right-0 h-2 "
                style={{ backgroundImage: "url('images/Rectangle.png')" }}
              ></div>
              
              <img
                src="images/player2.png"
                alt="Marcus Williams"
                className="w-16 h-16 rounded-xl mb-1 border-2 border-white/50"
              />
              <span className="text-sm text-white font-bold">327</span>
            </div>
            <div className="absolute -top-3 -right-3 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center text-sm font-bold text-gray-800 border-2 border-white shadow-lg">
              1
            </div>
          </div>
          <span className="text-sm text-gray-800 mt-2 font-bold">Marcus Williams</span>
        </div>

 
        <div className="flex flex-col items-center">
          <div className="relative">
            <div className="w-20 h-24 bg-gradient-to-br from-orange-300 to-orange-400 rounded-2xl shadow-lg flex flex-col items-center justify-center border-2 border-white/50 backdrop-blur-sm">
              <img
                src="images/player3.png"
                alt="Cameron C"
                className="w-12 h-12 rounded-xl mb-1"
              />
              <span className="text-xs text-white font-medium">238</span>
            </div>
            <div className="absolute -top-2 -right-2 w-6 h-6 bg-orange-400 rounded-full flex items-center justify-center text-xs font-bold text-white border-2 border-white shadow">
              3
            </div>
          </div>
          <span className="text-xs text-gray-700 mt-2 font-medium">Cameron C.</span>
        </div>
      </div>
    </div>
  </div>

  <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-6 shadow-lg border border-white/20 space-y-3">
    {leaderboardData.map((entry) => (
      <div
        key={entry.rank}
        className="flex items-center gap-3 p-3 bg-white/50 backdrop-blur-sm rounded-xl hover:bg-white/70 transition"
      >
        <span className="text-gray-500 font-semibold w-8">#{entry.rank}</span>
        <div className={`w-10 h-10 ${entry.color} rounded-full flex items-center justify-center`}>
          <img
            src={entry.image}
            alt={entry.name}
            className="w-10 h-10 rounded-full"
          />
        </div>
        <div className="flex-1">
          <div className="font-semibold text-gray-900 text-sm">{entry.name}</div>
          <div className="text-gray-500 text-xs">{entry.score}</div>
        </div>
      </div>
    ))}
  </div>
</div>
          


      </div>
    </div>
  );
};

export default Announcement;