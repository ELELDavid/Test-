import { useState } from 'react';
import { Flame, BookOpen, Target, TrendingUp, Award, Calendar, Clock } from 'lucide-react';
import useStore from '../store/useStore';
import { badges } from '../data/mockData';

const ProgressPage = () => {
  const { dailyStudyMinutes, streakDays, progress, achievements } = useStore();
  
  const totalCompleted = progress.reduce((sum, p) => sum + p.completed_count, 0);
  const avgAccuracy = progress.length > 0 
    ? Math.round(progress.reduce((sum, p) => sum + p.accuracy, 0) / progress.length)
    : 0;

  const unlockedBadges = achievements.length;
  const totalBadges = badges.length;

  const stats = [
    { icon: Flame, label: '连续学习', value: `${streakDays}天`, color: 'text-orange-500', bg: 'bg-orange-50' },
    { icon: BookOpen, label: '今日学习', value: `${dailyStudyMinutes}分钟`, color: 'text-blue-500', bg: 'bg-blue-50' },
    { icon: Target, label: '完成任务', value: `${totalCompleted}个`, color: 'text-green-500', bg: 'bg-green-50' },
    { icon: TrendingUp, label: '平均正确率', value: `${avgAccuracy}%`, color: 'text-purple-500', bg: 'bg-purple-50' },
    { icon: Award, label: '获得徽章', value: `${unlockedBadges}/${totalBadges}`, color: 'text-yellow-500', bg: 'bg-yellow-50' },
  ];

  const weekData = [
    { day: '周一', minutes: 30, completed: 15 },
    { day: '周二', minutes: 45, completed: 20 },
    { day: '周三', minutes: 20, completed: 10 },
    { day: '周四', minutes: 50, completed: 25 },
    { day: '周五', minutes: 35, completed: 18 },
    { day: '周六', minutes: 60, completed: 30 },
    { day: '周日', minutes: 40, completed: 22 },
  ];

  const maxMinutes = Math.max(...weekData.map(d => d.minutes));

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">学习进度</h1>
          <p className="text-gray-600 mt-2">追踪您的学习成果和成就</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className={`${stat.bg} rounded-xl p-4 text-center`}
            >
              <stat.icon size={28} className={`mx-auto mb-2 ${stat.color}`} />
              <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
              <p className="text-sm text-gray-600">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center space-x-2">
              <Calendar size={20} className="text-blue-500" />
              <span>本周学习情况</span>
            </h2>
            <div className="flex items-end justify-between h-48 gap-2">
              {weekData.map((day) => (
                <div key={day.day} className="flex-1 flex flex-col items-center">
                  <div className="w-full bg-gray-100 rounded-t-lg overflow-hidden mb-2">
                    <div
                      className="bg-gradient-to-t from-blue-500 to-blue-400 rounded-t-lg transition-all duration-500"
                      style={{ height: `${(day.minutes / maxMinutes) * 100}%` }}
                    />
                  </div>
                  <span className="text-sm font-medium text-gray-700">{day.day}</span>
                  <span className="text-xs text-gray-500">{day.minutes}分钟</span>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between text-sm">
              <div>
                <span className="text-gray-600">本周学习总计：</span>
                <span className="font-semibold text-gray-800">
                  {weekData.reduce((sum, d) => sum + d.minutes, 0)}分钟
                </span>
              </div>
              <div>
                <span className="text-gray-600">完成任务：</span>
                <span className="font-semibold text-gray-800">
                  {weekData.reduce((sum, d) => sum + d.completed, 0)}个
                </span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center space-x-2">
              <Clock size={20} className="text-green-500" />
              <span>学习时长分布</span>
            </h2>
            <div className="space-y-4">
              {[
                { label: '单词记忆', percentage: 35, color: 'bg-blue-500' },
                { label: '语法练习', percentage: 25, color: 'bg-green-500' },
                { label: '口语跟读', percentage: 20, color: 'bg-purple-500' },
                { label: '听力训练', percentage: 20, color: 'bg-orange-500' },
              ].map((item) => (
                <div key={item.label}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-700">{item.label}</span>
                    <span className="font-medium text-gray-800">{item.percentage}%</span>
                  </div>
                  <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${item.color} rounded-full transition-all duration-500`}
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center space-x-2">
            <Award size={20} className="text-yellow-500" />
            <span>成就徽章</span>
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
            {badges.map((badge) => {
              const isUnlocked = achievements.some((a) => a.badge_id === badge.id);
              return (
                <div
                  key={badge.id}
                  className={`relative p-4 rounded-xl text-center transition-all ${
                    isUnlocked
                      ? 'bg-gradient-to-br from-yellow-50 to-orange-50 border border-yellow-200'
                      : 'bg-gray-50 opacity-50'
                  }`}
                >
                  <div className={`text-3xl mb-2 ${isUnlocked ? '' : 'filter grayscale'}`}>
                    {badge.icon}
                  </div>
                  <p className={`text-sm font-medium ${isUnlocked ? 'text-gray-800' : 'text-gray-400'}`}>
                    {badge.name}
                  </p>
                  {!isUnlocked && (
                    <div className="absolute inset-0 bg-gray-900/80 rounded-xl flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                      <span className="text-white text-xs">{badge.description}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-6 bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">学习记录</h2>
          <div className="space-y-3">
            {progress.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
              >
                <div>
                  <p className="font-semibold text-gray-800">模块 {item.module_id}</p>
                  <p className="text-sm text-gray-500">
                    完成 {item.completed_count} 个任务 · 正确率 {item.accuracy}%
                  </p>
                </div>
                <div className="text-sm text-gray-500">
                  {item.last_studied_at ? (
                    new Date(item.last_studied_at).toLocaleDateString('zh-CN')
                  ) : (
                    '-'
                  )}
                </div>
              </div>
            ))}
            {progress.length === 0 && (
              <div className="text-center py-8 text-gray-500">
                <div className="text-4xl mb-2">📚</div>
                <p>暂无学习记录，开始学习吧！</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgressPage;
