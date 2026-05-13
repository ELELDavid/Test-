import { useNavigate } from 'react-router-dom';
import { languages } from '../../data/mockData';
import useStore from '../../store/useStore';

const HeroSection = () => {
  const navigate = useNavigate();
  const { user, setCurrentLanguage } = useStore();

  const handleLanguageSelect = (language: string) => {
    setCurrentLanguage(language as any);
    navigate('/courses');
  };

  return (
    <section className="bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 text-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            开启您的
            <span className="text-yellow-300">多语种</span>
            学习之旅
          </h1>
          <p className="text-lg md:text-xl text-blue-100 mb-12 max-w-2xl mx-auto">
            沉浸式语言学习体验，支持英语、日语、韩语等主流语言，
            让学习变得更有趣、更高效！
          </p>

          <div className="mb-12">
            <h2 className="text-xl font-semibold mb-6">选择您想学习的语言</h2>
            <div className="flex flex-wrap justify-center gap-4">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => handleLanguageSelect(lang.code)}
                  className="px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl hover:bg-white/20 transition-all transform hover:scale-105"
                >
                  <span className="text-3xl block mb-2">{lang.flag}</span>
                  <span className="text-lg font-semibold">{lang.name}</span>
                </button>
              ))}
            </div>
          </div>

          {!user && (
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => navigate('/register')}
                className="px-8 py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-blue-50 transition-colors"
              >
                免费注册开始学习
              </button>
              <button
                onClick={() => navigate('/courses')}
                className="px-8 py-3 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-colors"
              >
                浏览课程
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
