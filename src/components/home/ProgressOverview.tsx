import { Flame, BookOpen, Target, TrendingUp } from 'lucide-react';
import useStore from '../../store/useStore';

const ProgressOverview = () => {
  const { dailyStudyMinutes, streakDays, progress } = useStore();

  const totalCompleted = progress.reduce((sum, p) => sum + p.completed_count, 0);
  const avgAccuracy = progress.length > 0 
    ? Math.round(progress.reduce((sum, p) => sum + p.accuracy, 0) / progress.length)
    : 0;

  const stats = [
    { icon: Flame, label: '连续学习', value: `${streakDays}天`, color: 'text-orange-500' },
    { icon: BookOpen, label: '今日学习', value: `${dailyStudyMinutes}分钟`, color: 'text-blue-500' },
    { icon: Target, label: '完成任务', value: `${totalCompleted}个`, color: 'text-green-500' },
    { icon: TrendingUp, label: '平均正确率', value: `${avgAccuracy}%`, color: 'text-purple-500' },
  ];

  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-gray-800 text-center mb-8">学习概览</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-white rounded-xl p-4 shadow-sm text-center hover:shadow-md transition-shadow"
            >
              <stat.icon size={32} className={`mx-auto mb-2 ${stat.color}`} />
              <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
              <p className="text-sm text-gray-500">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProgressOverview;
