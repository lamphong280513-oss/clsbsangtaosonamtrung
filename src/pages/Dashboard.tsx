import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { useAppStore } from '../lib/store';
import { Trophy, Flame, Clock, BookOpen } from 'lucide-react';

export default function Dashboard() {
  const { progress, subjects } = useAppStore();

  const stats = [
    { 
      label: 'Bài học hoàn thành', 
      value: progress.completedLessons.length, 
      icon: BookOpen, 
      color: 'text-blue-500', 
      bg: 'bg-blue-50' 
    },
    { 
      label: 'Chuỗi ngày học', 
      value: `${progress.streakDays} ngày`, 
      icon: Flame, 
      color: 'text-orange-500', 
      bg: 'bg-orange-50' 
    },
    { 
      label: 'Thời gian học', 
      value: `${Math.round(progress.totalTimeSpent / 60)} giờ`, 
      icon: Clock, 
      color: 'text-purple-500', 
      bg: 'bg-purple-50' 
    },
    { 
      label: 'Điểm trung bình', 
      value: '8.5', 
      icon: Trophy, 
      color: 'text-yellow-500', 
      bg: 'bg-yellow-50' 
    },
  ];

  const chartData = [
    { name: 'T2', score: 4 },
    { name: 'T3', score: 6 },
    { name: 'T4', score: 8 },
    { name: 'T5', score: 5 },
    { name: 'T6', score: 9 },
    { name: 'T7', score: 7 },
    { name: 'CN', score: 8 },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Xin chào, Học viên! 👋</h1>
        <p className="text-gray-500">Chào mừng bạn quay trở lại với không gian sáng tạo số.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 card-hover">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
                <stat.icon size={24} />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-gray-900">{stat.value}</h3>
            <p className="text-sm text-gray-500">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Charts & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-gray-900 mb-6">Tiến độ học tập tuần này</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#64748b', fontSize: 12 }} 
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#64748b', fontSize: 12 }} 
                />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                />
                <Bar dataKey="score" fill="#4A90E2" radius={[4, 4, 0, 0]} barSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-gray-900 mb-6">Hoạt động gần đây</h3>
          <div className="space-y-6">
            {[1, 2, 3].map((_, i) => (
              <div key={i} className="flex gap-4">
                <div className="w-2 h-2 mt-2 rounded-full bg-blue-500 shrink-0" />
                <div>
                  <p className="text-sm font-medium text-gray-900">Hoàn thành bài học "AI là gì?"</p>
                  <p className="text-xs text-gray-500">2 giờ trước</p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-6 py-2 text-sm text-blue-600 font-medium hover:bg-blue-50 rounded-lg transition-colors">
            Xem tất cả
          </button>
        </div>
      </div>

      {/* Recommended Courses */}
      <div>
        <h3 className="text-lg font-bold text-gray-900 mb-6">Khóa học đề xuất</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {subjects.slice(0, 3).map((subject) => (
            <div key={subject.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 card-hover group cursor-pointer">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform">
                {/* Simple icon mapping based on mock data strings */}
                <BookOpen size={24} />
              </div>
              <h4 className="text-lg font-bold text-gray-900 mb-2">{subject.name}</h4>
              <p className="text-sm text-gray-500 line-clamp-2">{subject.description}</p>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-xs font-medium px-2 py-1 bg-gray-100 rounded text-gray-600">
                  {subject.lessons.length} bài học
                </span>
                <span className="text-sm font-medium text-blue-600 group-hover:translate-x-1 transition-transform">
                  Học ngay &rarr;
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
