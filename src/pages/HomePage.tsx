import { ArrowRight } from 'lucide-react';
import HeroSection from '../components/home/HeroSection';
import ProgressOverview from '../components/home/ProgressOverview';
import CourseCard from '../components/home/CourseCard';
import { courses, languages } from '../data/mockData';
import { cn } from '../utils/helpers';

const HomePage = () => {
  const featuredCourses = courses.slice(0, 6);

  return (
    <div>
      <HeroSection />
      <ProgressOverview />
      
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">热门课程</h2>
              <p className="text-gray-600 mt-1">选择适合您的课程开始学习</p>
            </div>
            <a
              href="/courses"
              className={cn(
                'flex items-center space-x-1 text-blue-600 hover:text-blue-700',
                'font-medium transition-colors'
              )}
            >
              <span>查看全部</span>
              <ArrowRight size={18} />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-800 text-center mb-8">为什么选择我们</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl mb-4">📚</div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">丰富的课程内容</h3>
              <p className="text-gray-600">涵盖英语、日语、韩语等多种语言，分级课程体系满足不同水平学习者需求</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">🎮</div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">互动式学习</h3>
              <p className="text-gray-600">单词记忆、语法练习、口语跟读、听力训练，多样化学习方式</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">🏆</div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">成就激励系统</h3>
              <p className="text-gray-600">徽章收集、等级提升、学习统计，让学习更有动力</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-800 text-center mb-8">支持多种语言</h2>
          <div className="flex flex-wrap justify-center gap-8">
            {languages.map((lang) => (
              <div
                key={lang.code}
                className="text-center p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow"
              >
                <span className="text-5xl block mb-3">{lang.flag}</span>
                <h3 className="text-lg font-semibold text-gray-800">{lang.name}</h3>
                <p className="text-sm text-gray-500 mt-1">丰富的学习资源</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
