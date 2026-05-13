import { useParams, useNavigate } from 'react-router-dom';
import { BookOpen, Clock, ChevronRight, CheckCircle, Star, Award } from 'lucide-react';
import { courses, modules, levels } from '../data/mockData';
import { getLevelName, getModuleTypeName, getModuleTypeIcon } from '../utils/helpers';

const CourseDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const course = courses.find((c) => c.id === id);
  const courseModules = modules.filter((m) => m.course_id === id);
  const levelInfo = levels.find((l) => l.code === course?.level);

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">📚</div>
          <h2 className="text-xl font-semibold text-gray-800">课程不存在</h2>
        </div>
      </div>
    );
  }

  const handleStartLearning = (moduleId: string) => {
    navigate(`/learn/${course.id}/${moduleId}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
          <div className="relative h-64">
            <img
              src={course.cover_image}
              alt={course.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4">
              <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${levelInfo?.color} mb-2`}>
                {getLevelName(course.level)}
              </span>
              <h1 className="text-3xl font-bold text-white">{course.title}</h1>
            </div>
          </div>

          <div className="p-6">
            <p className="text-gray-600 mb-6">{course.description}</p>
            
            <div className="flex flex-wrap gap-4 mb-6">
              <div className="flex items-center space-x-2 text-gray-600">
                <Clock size={20} />
                <span>{course.estimated_hours}小时课程</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-600">
                <BookOpen size={20} />
                <span>{courseModules.length}个学习模块</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-4">课程大纲</h2>
          <div className="space-y-3">
            {courseModules.map((module, index) => (
              <div
                key={module.id}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                onClick={() => handleStartLearning(module.id)}
              >
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-xl">
                    {getModuleTypeIcon(module.type)}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">
                      {module.title}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {getModuleTypeName(module.type)} · {module.description}
                    </p>
                  </div>
                </div>
                <ChevronRight size={20} className="text-gray-400" />
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">学习目标</h2>
          <ul className="space-y-3">
            {[
              '掌握基础词汇和日常对话',
              '理解并运用基础语法知识',
              '提升口语表达能力',
              '增强听力理解能力',
              '建立学习习惯和信心',
            ].map((goal, index) => (
              <li key={index} className="flex items-center space-x-3">
                <CheckCircle size={20} className="text-green-500 flex-shrink-0" />
                <span className="text-gray-700">{goal}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 text-center">
          <button
            onClick={() => handleStartLearning(courseModules[0]?.id || '')}
            className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
          >
            开始学习
          </button>
        </div>
      </div>
    </div>
  );
};

export default CourseDetailPage;
