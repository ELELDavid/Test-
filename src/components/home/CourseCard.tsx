import { useNavigate } from 'react-router-dom';
import { BookOpen, Clock } from 'lucide-react';
import { Course } from '../../types';
import { getLevelName } from '../../utils/helpers';
import { levels } from '../../data/mockData';

interface CourseCardProps {
  course: Course;
}

const CourseCard = ({ course }: CourseCardProps) => {
  const navigate = useNavigate();
  const levelInfo = levels.find((l) => l.code === course.level);

  return (
    <div
      onClick={() => navigate(`/courses/${course.id}`)}
      className="bg-white rounded-xl shadow-md overflow-hidden cursor-pointer hover:shadow-xl transition-shadow transform hover:-translate-y-1"
    >
      <div className="relative h-40 overflow-hidden">
        <img
          src={course.cover_image}
          alt={course.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 right-3">
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${levelInfo?.color}`}>
            {getLevelName(course.level)}
          </span>
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-1">
          {course.title}
        </h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {course.description}
        </p>
        <div className="flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center space-x-1">
            <BookOpen size={16} />
            <span>{course.estimated_hours}小时</span>
          </div>
          <div className="flex items-center space-x-1">
            <Clock size={16} />
            <span>预计{Math.ceil(course.estimated_hours / 2)}天完成</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
