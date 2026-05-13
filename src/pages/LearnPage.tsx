import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Volume2, Mic, MicOff, Check, X, RotateCcw } from 'lucide-react';
import { courses, modules, contents } from '../data/mockData';
import useStore from '../store/useStore';
import { VocabularyData, GrammarData, SpeakingData, ListeningData } from '../types';

const LearnPage = () => {
  const { courseId, moduleId } = useParams<{ courseId: string; moduleId: string }>();
  const navigate = useNavigate();
  const { addProgress, updateProgress, addAchievement, incrementStreak, setDailyStudyMinutes } = useStore();
  
  const course = courses.find((c) => c.id === courseId);
  const module = modules.find((m) => m.id === moduleId);
  const moduleContents = contents.filter((c) => c.module_id === moduleId);
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [totalQuestions, setTotalQuestions] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [speakingScore, setSpeakingScore] = useState(0);
  const [showSpeakingResult, setShowSpeakingResult] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [studyStartTime, setStudyStartTime] = useState(Date.now());
  
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      const elapsed = Math.floor((Date.now() - studyStartTime) / 60000);
      setDailyStudyMinutes(elapsed);
    }, 60000);
    return () => clearInterval(timer);
  }, [studyStartTime, setDailyStudyMinutes]);

  const currentContent = moduleContents[currentIndex];
  
  if (!course || !module) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">📚</div>
          <h2 className="text-xl font-semibold text-gray-800">课程或模块不存在</h2>
        </div>
      </div>
    );
  }

  const handleNext = () => {
    if (currentIndex < moduleContents.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setIsFlipped(false);
      setSelectedAnswer(null);
      setShowResult(false);
      setShowSpeakingResult(false);
    } else {
      const accuracy = totalQuestions > 0 ? Math.round((score / totalQuestions) * 100) : 100;
      updateProgress(moduleId, moduleContents.length, accuracy);
      addAchievement({
        id: `ach-${Date.now()}`,
        user_id: 'current-user',
        badge_id: 'b1',
        unlocked_at: new Date().toISOString(),
      });
      incrementStreak();
      setIsComplete(true);
    }
  };

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const handleSelectAnswer = (index: number) => {
    if (showResult) return;
    setSelectedAnswer(index);
  };

  const handleSubmitAnswer = () => {
    if (selectedAnswer === null) return;
    const grammarData = currentContent.data as GrammarData;
    setShowResult(true);
    setTotalQuestions(totalQuestions + 1);
    if (selectedAnswer === grammarData.exercises[0].answer) {
      setScore(score + 1);
    }
  };

  const handleSpeak = async () => {
    if (isRecording) {
      setIsRecording(false);
      setShowSpeakingResult(true);
      setSpeakingScore(Math.floor(Math.random() * 30) + 70);
    } else {
      setIsRecording(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setIsFlipped(false);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setTotalQuestions(0);
    setIsRecording(false);
    setSpeakingScore(0);
    setShowSpeakingResult(false);
    setIsComplete(false);
    setStudyStartTime(Date.now());
  };

  if (isComplete) {
    const accuracy = Math.round((score / totalQuestions) * 100);
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-lg p-8 max-w-md w-full text-center">
          <div className="text-6xl mb-4">🎉</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">学习完成！</h2>
          <p className="text-gray-600 mb-6">恭喜您完成了本模块的学习</p>
          
          <div className="bg-gray-50 rounded-xl p-4 mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-gray-600">正确率</span>
              <span className={`text-2xl font-bold ${accuracy >= 80 ? 'text-green-500' : accuracy >= 60 ? 'text-yellow-500' : 'text-red-500'}`}>
                {accuracy}%
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">完成题目</span>
              <span className="text-xl font-semibold text-gray-800">{totalQuestions} 题</span>
            </div>
          </div>

          <div className="flex gap-4">
            <button
              onClick={handleRestart}
              className="flex-1 py-3 bg-gray-100 text-gray-700 font-semibold rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center space-x-2"
            >
              <RotateCcw size={18} />
              <span>重新学习</span>
            </button>
            <button
              onClick={() => navigate(`/courses/${courseId}`)}
              className="flex-1 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
            >
              <ArrowLeft size={18} />
              <span>返回课程</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => navigate(`/courses/${courseId}`)}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors"
          >
            <ArrowLeft size={20} />
            <span>返回课程</span>
          </button>
          <div className="flex items-center space-x-4">
            <span className="text-gray-600">
              {currentIndex + 1} / {moduleContents.length}
            </span>
            {totalQuestions > 0 && (
              <span className="text-gray-600">
                正确率: {Math.round((score / totalQuestions) * 100)}%
              </span>
            )}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="text-2xl">
              {module.type === 'vocabulary' && '📚'}
              {module.type === 'grammar' && '📖'}
              {module.type === 'speaking' && '🎤'}
              {module.type === 'listening' && '👂'}
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-800">{module.title}</h2>
              <p className="text-sm text-gray-500">{module.description}</p>
            </div>
          </div>
        </div>

        {module.type === 'vocabulary' && currentContent && (
          <div className="bg-white rounded-xl shadow-lg p-8 mb-6">
            <div
              className="relative h-64 cursor-pointer perspective-1000"
              onClick={handleFlip}
            >
              <div
                className={`absolute inset-0 transform-style-3d transition-transform duration-500 ${
                  isFlipped ? 'rotate-y-180' : ''
                }`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex flex-col items-center justify-center text-white backface-hidden">
                  <div className="text-sm opacity-80 mb-2">单词</div>
                  <div className="text-4xl font-bold mb-4">
                    {(currentContent.data as VocabularyData).word}
                  </div>
                  <div className="text-lg opacity-80">
                    {(currentContent.data as VocabularyData).pronunciation}
                  </div>
                  <div className="mt-4 text-sm opacity-60">点击卡片查看释义</div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex flex-col items-center justify-center text-white backface-hidden rotate-y-180">
                  <div className="text-sm opacity-80 mb-2">释义</div>
                  <div className="text-3xl font-bold mb-4">
                    {(currentContent.data as VocabularyData).meaning}
                  </div>
                  <div className="text-center px-4">
                    <div className="text-sm opacity-80 mb-1">例句</div>
                    <div className="text-lg">{(currentContent.data as VocabularyData).example}</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-center mt-4">
              <button
                onClick={() => {
                  const utterance = new SpeechSynthesisUtterance(
                    (currentContent.data as VocabularyData).word
                  );
                  speechSynthesis.speak(utterance);
                }}
                className="flex items-center space-x-2 px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
              >
                <Volume2 size={20} />
                <span>发音</span>
              </button>
            </div>
          </div>
        )}

        {module.type === 'grammar' && currentContent && (
          <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
            <div className="mb-6">
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                {(currentContent.data as GrammarData).rule}
              </h3>
              <p className="text-gray-600">
                {(currentContent.data as GrammarData).explanation}
              </p>
            </div>

            <div className="bg-blue-50 rounded-lg p-4 mb-6">
              <h4 className="font-semibold text-blue-800 mb-2">例句</h4>
              <div className="space-y-2">
                {(currentContent.data as GrammarData).examples.map((example, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <span className="text-blue-600 font-medium">{example.sentence}</span>
                    <span className="text-gray-600">{example.translation}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-gray-800 mb-4">练习题</h4>
              <div className="text-lg mb-4">
                {(currentContent.data as GrammarData).exercises[0].question}
              </div>
              <div className="space-y-3">
                {(currentContent.data as GrammarData).exercises[0].options.map((option, index) => {
                  const isCorrect = index === (currentContent.data as GrammarData).exercises[0].answer;
                  const isSelected = selectedAnswer === index;
                  
                  let buttonClass = 'border-gray-300 hover:bg-gray-50';
                  if (showResult) {
                    buttonClass = isCorrect
                      ? 'border-green-500 bg-green-50 text-green-700'
                      : isSelected
                      ? 'border-red-500 bg-red-50 text-red-700'
                      : 'border-gray-300 opacity-50';
                  } else if (isSelected) {
                    buttonClass = 'border-blue-500 bg-blue-50 text-blue-700';
                  }
                  
                  return (
                    <button
                      key={index}
                      onClick={() => handleSelectAnswer(index)}
                      disabled={showResult}
                      className={`w-full p-4 border-2 rounded-lg text-left transition-colors flex items-center space-x-3 ${buttonClass}`}
                    >
                      <span className="font-medium">{String.fromCharCode(65 + index)}.</span>
                      <span>{option}</span>
                      {showResult && isCorrect && <Check size={20} className="ml-auto" />}
                      {showResult && isSelected && !isCorrect && <X size={20} className="ml-auto" />}
                    </button>
                  );
                })}
              </div>
              
              {!showResult ? (
                <button
                  onClick={handleSubmitAnswer}
                  disabled={selectedAnswer === null}
                  className="mt-6 w-full py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
                >
                  提交答案
                </button>
              ) : (
                <div className="mt-4 p-4 bg-green-50 rounded-lg text-green-700">
                  {selectedAnswer === (currentContent.data as GrammarData).exercises[0].answer ? (
                    '🎉 回答正确！'
                  ) : (
                    `正确答案是 ${String.fromCharCode(65 + (currentContent.data as GrammarData).exercises[0].answer)}`
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {module.type === 'speaking' && currentContent && (
          <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
            <div className="text-center mb-6">
              <h3 className="text-xl font-bold text-gray-800 mb-2">跟读练习</h3>
              <p className="text-gray-600">请跟读下面的句子</p>
            </div>

            <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl p-6 mb-6 text-center">
              <div className="text-white text-2xl font-medium">
                {(currentContent.data as SpeakingData).text}
              </div>
            </div>

            <div className="flex justify-center mb-6">
              <button
                onClick={() => {
                  const utterance = new SpeechSynthesisUtterance(
                    (currentContent.data as SpeakingData).text
                  );
                  speechSynthesis.speak(utterance);
                }}
                className="flex items-center space-x-2 px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
              >
                <Volume2 size={20} />
                <span>听示范发音</span>
              </button>
            </div>

            <div className="text-center">
              <button
                onClick={handleSpeak}
                className={`w-24 h-24 rounded-full flex items-center justify-center transition-all ${
                  isRecording
                    ? 'bg-red-500 animate-pulse scale-110'
                    : 'bg-blue-600 hover:bg-blue-700'
                }`}
              >
                {isRecording ? <MicOff size={40} className="text-white" /> : <Mic size={40} className="text-white" />}
              </button>
              <p className="mt-4 text-gray-600">
                {isRecording ? '正在录音，请说话...' : '点击开始录音'}
              </p>
            </div>

            {showSpeakingResult && (
              <div className="mt-6 p-4 bg-gray-50 rounded-xl">
                <div className="text-center">
                  <div className="text-sm text-gray-600 mb-2">发音评分</div>
                  <div className={`text-4xl font-bold ${speakingScore >= 80 ? 'text-green-500' : speakingScore >= 60 ? 'text-yellow-500' : 'text-red-500'}`}>
                    {speakingScore}
                  </div>
                  <div className="text-sm text-gray-500 mt-2">
                    {speakingScore >= 80 ? '优秀！发音很标准' : speakingScore >= 60 ? '不错！继续努力' : '加油！多练习几次'}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {module.type === 'listening' && currentContent && (
          <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
            <div className="text-center mb-6">
              <h3 className="text-xl font-bold text-gray-800 mb-2">听力练习</h3>
              <p className="text-gray-600">听音频并回答问题</p>
            </div>

            <div className="flex justify-center mb-6">
              <button
                onClick={() => {
                  const utterance = new SpeechSynthesisUtterance(
                    (currentContent.data as ListeningData).text
                  );
                  speechSynthesis.speak(utterance);
                }}
                className="flex items-center space-x-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Volume2 size={20} />
                <span>播放音频</span>
              </button>
            </div>

            <div className="bg-gray-50 rounded-lg p-4 mb-6">
              <h4 className="font-semibold text-gray-700 mb-2">文本参考</h4>
              <p className="text-gray-600">{(currentContent.data as ListeningData).text}</p>
            </div>

            <div>
              <h4 className="font-semibold text-gray-800 mb-4">问题</h4>
              <div className="space-y-4">
                {(currentContent.data as ListeningData).questions.map((question, qIndex) => (
                  <div key={qIndex} className="mb-4">
                    <div className="text-lg mb-3">{question.question}</div>
                    <div className="space-y-2">
                      {question.options.map((option, oIndex) => {
                        const isCorrect = oIndex === question.answer;
                        const isSelected = selectedAnswer === oIndex;
                        
                        let buttonClass = 'border-gray-300 hover:bg-gray-50';
                        if (showResult) {
                          buttonClass = isCorrect
                            ? 'border-green-500 bg-green-50 text-green-700'
                            : isSelected
                            ? 'border-red-500 bg-red-50 text-red-700'
                            : 'border-gray-300 opacity-50';
                        } else if (isSelected) {
                          buttonClass = 'border-blue-500 bg-blue-50 text-blue-700';
                        }
                        
                        return (
                          <button
                            key={oIndex}
                            onClick={() => handleSelectAnswer(oIndex)}
                            disabled={showResult}
                            className={`w-full p-3 border-2 rounded-lg text-left transition-colors flex items-center space-x-3 ${buttonClass}`}
                          >
                            <span className="font-medium">{String.fromCharCode(65 + oIndex)}.</span>
                            <span>{option}</span>
                            {showResult && isCorrect && <Check size={18} className="ml-auto" />}
                            {showResult && isSelected && !isCorrect && <X size={18} className="ml-auto" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
              
              {!showResult ? (
                <button
                  onClick={handleSubmitAnswer}
                  disabled={selectedAnswer === null}
                  className="mt-6 w-full py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
                >
                  提交答案
                </button>
              ) : (
                <div className="mt-4 p-4 bg-green-50 rounded-lg text-green-700">
                  {selectedAnswer === (currentContent.data as ListeningData).questions[0].answer ? (
                    '🎉 回答正确！'
                  ) : (
                    `正确答案是 ${String.fromCharCode(65 + (currentContent.data as ListeningData).questions[0].answer)}`
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        <div className="flex justify-end">
          <button
            onClick={handleNext}
            className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
          >
            <span>{currentIndex < moduleContents.length - 1 ? '下一个' : '完成学习'}</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default LearnPage;
