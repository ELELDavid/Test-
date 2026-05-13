import { useState } from 'react';
import { User, Mail, Calendar, Settings, Edit2, Save, BookOpen, Target, TrendingUp, Globe } from 'lucide-react';
import useStore from '../store/useStore';
import { courses } from '../data/mockData';
import { getLanguageName } from '../utils/helpers';

const ProfilePage = () => {
  const { user, logout, progress, achievements } = useStore();
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user?.name || '');

  const totalCompleted = progress.reduce((sum, p) => sum + p.completed_count, 0);
  const avgAccuracy = progress.length > 0 
    ? Math.round(progress.reduce((sum, p) => sum + p.accuracy, 0) / progress.length)
    : 0;

  const completedCourses = Math.min(Math.floor(totalCompleted / 10), courses.length);

  const handleSave = () => {
    setIsEditing(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-8 text-white mb-8">
          <div className="flex items-center space-x-6">
            <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center">
              <User size={48} />
            </div>
            <div className="flex-1">
              {isEditing ? (
                <div className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="px-4 py-2 bg-white/20 rounded-lg border border-white/30 text-white focus:outline-none focus:ring-2 focus:ring-white/50"
                  />
                  <button
                    onClick={handleSave}
                    className="p-2 bg-white/20 rounded-lg hover:bg-white/30 transition-colors"
                  >
                    <Save size={20} />
                  </button>
                </div>
              ) : (
                <>
                  <h1 className="text-2xl font-bold">{user?.name || user?.email}</h1>
                  <button
                    onClick={() => setIsEditing(true)}
                    className="flex items-center space-x-1 text-blue-100 hover:text-white transition-colors mt-1"
                  >
                    <Edit2 size={16} />
                    <span className="text-sm">编辑资料</span>
                  </button>
                </>
              )}
              <div className="flex items-center space-x-4 mt-3">
                <div className="flex items-center space-x-1 text-blue-100">
                  <Mail size={16} />
                  <span className="text-sm">{user?.email}</span>
                </div>
                <div className="flex items-center space-x-1 text-blue-100">
                  <Calendar size={16} />
                  <span className="text-sm">
                    加入于 {new Date(user?.created_at || Date.now()).toLocaleDateString('zh-CN')}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <BookOpen size={20} className="text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">学习任务</p>
                <p className="text-xl font-bold text-gray-800">{totalCompleted}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <Target size={20} className="text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">平均正确率</p>
                <p className="text-xl font-bold text-gray-800">{avgAccuracy}%</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                <TrendingUp size={20} className="text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">获得徽章</p>
                <p className="text-xl font-bold text-gray-800">{achievements.length}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-4">学习统计</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <p className="text-2xl font-bold text-gray-800">{completedCourses}</p>
              <p className="text-sm text-gray-500">完成课程</p>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <p className="text-2xl font-bold text-gray-800">24</p>
              <p className="text-sm text-gray-500">学习天数</p>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <p className="text-2xl font-bold text-gray-800">120</p>
              <p className="text-sm text-gray-500">学习时长(小时)</p>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <p className="text-2xl font-bold text-gray-800">3</p>
              <p className="text-sm text-gray-500">学习语言</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-4">学习偏好</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <Globe size={20} className="text-blue-500" />
                <span className="font-medium text-gray-800">偏好语言</span>
              </div>
              <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none">
                <option>英语</option>
                <option>日语</option>
                <option>韩语</option>
              </select>
            </div>
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <span className="font-medium text-gray-800">每日学习目标</span>
              <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none">
                <option>15分钟</option>
                <option>30分钟</option>
                <option>45分钟</option>
                <option>60分钟</option>
              </select>
            </div>
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <span className="font-medium text-gray-800">学习提醒</span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" defaultChecked className="sr-only peer" />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">推荐课程</h2>
          <div className="space-y-3">
            {courses.slice(0, 3).map((course) => (
              <div
                key={course.id}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
              >
                <div className="flex items-center space-x-4">
                  <img
                    src={course.cover_image}
                    alt={course.title}
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                  <div>
                    <h3 className="font-semibold text-gray-800">{course.title}</h3>
                    <p className="text-sm text-gray-500">{getLanguageName(course.language)} · {course.estimated_hours}小时</p>
                  </div>
                </div>
                <span className="text-blue-600 font-medium">继续学习 →</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8">
          <button
            onClick={logout}
            className="w-full py-3 bg-red-50 text-red-600 font-semibold rounded-lg hover:bg-red-100 transition-colors flex items-center justify-center space-x-2"
          >
            <Settings size={18} />
            <span>退出登录</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
