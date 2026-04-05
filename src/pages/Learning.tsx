import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronLeft, Book, MessageSquare, Headphones, Mic, CheckCircle, Play, Pause, SkipForward, Volume2, VolumeX, RotateCcw } from 'lucide-react';

const Learning = () => {
  const { courseId, moduleId } = useParams<{ courseId: string; moduleId: string }>();
  const [module, setModule] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [answers, setAnswers] = useState<{ [key: string]: any }>({});
  const [showAnswer, setShowAnswer] = useState(false);

  // Mock module data for demo purposes
  const mockModule = {
    id: '10000000-0000-0000-0000-000000000001',
    course_id: '00000000-0000-0000-0000-000000000001',
    type: 'vocabulary',
    title: 'Greetings',
    content: {
      words: [
        {
          word: 'Hello',
          translation: '你好',
          example: 'Hello, how are you?',
          audio: 'hello.mp3'
        },
        {
          word: 'Goodbye',
          translation: '再见',
          example: 'Goodbye, see you tomorrow!',
          audio: 'goodbye.mp3'
        },
        {
          word: 'Thank you',
          translation: '谢谢',
          example: 'Thank you for your help!',
          audio: 'thank_you.mp3'
        },
        {
          word: 'Sorry',
          translation: '对不起',
          example: 'Sorry for being late.',
          audio: 'sorry.mp3'
        }
      ]
    },
    order: 1
  };

  useEffect(() => {
    // Simulate API call to fetch module data
    const fetchModuleData = async () => {
      setIsLoading(true);
      try {
        // In production, this would call the actual API
        await new Promise(resolve => setTimeout(resolve, 1000));
        setModule(mockModule);
      } catch (error) {
        console.error('Error fetching module data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchModuleData();
  }, [courseId, moduleId]);

  const handleAnswerChange = (key: string, value: any) => {
    setAnswers(prev => ({ ...prev, [key]: value }));
  };

  const handleSubmit = () => {
    // In production, this would submit the answers to the API
    console.log('Submitted answers:', answers);
    setShowAnswer(true);
  };

  const handleNext = () => {
    if (currentIndex < (module?.content.words.length || 0) - 1) {
      setCurrentIndex(prev => prev + 1);
      setShowAnswer(false);
      setAnswers({});
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
      setShowAnswer(false);
      setAnswers({});
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="h-12 bg-gray-200 rounded-lg animate-pulse"></div>
        <div className="h-64 bg-gray-200 rounded-xl animate-pulse"></div>
        <div className="space-y-4">
          <div className="h-8 bg-gray-200 rounded animate-pulse"></div>
          <div className="h-4 bg-gray-200 rounded animate-pulse w-3/4"></div>
        </div>
        <div className="h-12 bg-gray-200 rounded-lg animate-pulse"></div>
      </div>
    );
  }

  if (!module) {
    return (
      <div className="bg-white rounded-xl p-12 text-center shadow-md">
        <Book className="text-gray-400 mx-auto mb-4" size={48} />
        <h3 className="text-xl font-semibold text-gray-800 mb-2">Module not found</h3>
        <p className="text-gray-600 mb-6">The module you're looking for doesn't exist or has been removed.</p>
        <Link 
          to={`/course/${courseId}`} 
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Back to Course
        </Link>
      </div>
    );
  }

  const currentWord = module.content.words[currentIndex];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Link to={`/course/${courseId}`} className="flex items-center text-gray-600 hover:text-gray-800">
          <ChevronLeft size={20} className="mr-2" />
          Back to Course
        </Link>
        <div className="text-sm text-gray-500">
          {currentIndex + 1} of {module.content.words.length}
        </div>
      </div>

      {/* Module Title */}
      <div className="bg-gradient-to-r from-blue-600 to-green-500 rounded-xl p-6 text-white shadow-lg">
        <h1 className="text-2xl font-bold mb-2">{module.title}</h1>
        <div className="flex items-center">
          {module.type === 'vocabulary' && <Book size={18} className="mr-2" />}
          {module.type === 'grammar' && <MessageSquare size={18} className="mr-2" />}
          {module.type === 'oral' && <Mic size={18} className="mr-2" />}
          {module.type === 'listening' && <Headphones size={18} className="mr-2" />}
          <span className="text-white/80">{module.type.charAt(0).toUpperCase() + module.type.slice(1)} Module</span>
        </div>
      </div>

      {/* Learning Content */}
      <div className="bg-white rounded-xl p-8 shadow-md">
        {/* Vocabulary Module */}
        {module.type === 'vocabulary' && (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-800 mb-2">{currentWord.word}</h2>
              <p className="text-xl text-gray-600 mb-4">{currentWord.translation}</p>
              <div className="flex justify-center space-x-4 mb-6">
                <button 
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center hover:bg-blue-200 transition-colors"
                >
                  {isPlaying ? <Pause className="text-blue-600" size={24} /> : <Play className="text-blue-600" size={24} />}
                </button>
                <button className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors">
                  <Volume2 className="text-gray-600" size={24} />
                </button>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="font-medium text-gray-800 mb-2">Example</h3>
              <p className="text-gray-600">{currentWord.example}</p>
            </div>

            <div className="space-y-4">
              <h3 className="font-medium text-gray-800">Practice</h3>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  What's the translation of "{currentWord.word}"?
                </label>
                <input
                  type="text"
                  value={answers.translation || ''}
                  onChange={(e) => handleAnswerChange('translation', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  placeholder="Enter translation"
                />
              </div>
              
              {showAnswer && (
                <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
                  <h4 className="font-medium text-green-800 mb-2">Correct Answer</h4>
                  <p className="text-green-700">{currentWord.translation}</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Grammar Module */}
        {module.type === 'grammar' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Grammar Rule</h2>
              <div className="bg-gray-50 rounded-lg p-4 mb-4">
                <p className="text-gray-800 font-medium">Subject + Verb + Object</p>
              </div>
              <h3 className="font-medium text-gray-800 mb-2">Examples</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-600">
                <li>I eat apples</li>
                <li>She drinks water</li>
                <li>They play football</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="font-medium text-gray-800">Practice</h3>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Complete the sentence: "_____ (to eat) dinner"
                </label>
                <input
                  type="text"
                  value={answers.grammar || ''}
                  onChange={(e) => handleAnswerChange('grammar', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  placeholder="Enter the correct form"
                />
              </div>
              
              {showAnswer && (
                <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
                  <h4 className="font-medium text-green-800 mb-2">Correct Answer</h4>
                  <p className="text-green-700">I eat dinner</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Oral Module */}
        {module.type === 'oral' && (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">{currentWord.word}</h2>
              <div className="flex justify-center space-x-4 mb-6">
                <button 
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center hover:bg-blue-200 transition-colors"
                >
                  {isPlaying ? <Pause className="text-blue-600" size={24} /> : <Play className="text-blue-600" size={24} />}
                </button>
                <button 
                  onClick={() => setIsRecording(!isRecording)}
                  className={`w-12 h-12 rounded-full ${isRecording ? 'bg-red-100' : 'bg-gray-100'} flex items-center justify-center hover:${isRecording ? 'bg-red-200' : 'bg-gray-200'} transition-colors`}
                >
                  <Mic className={isRecording ? 'text-red-600' : 'text-gray-600'} size={24} />
                </button>
              </div>
              {isRecording && (
                <div className="mt-4 text-center">
                  <div className="inline-block w-4 h-4 bg-red-500 rounded-full animate-pulse"></div>
                  <p className="text-sm text-red-600 mt-2">Recording...</p>
                </div>
              )}
            </div>

            <div className="space-y-4">
              <h3 className="font-medium text-gray-800">Pronunciation Tips</h3>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-gray-600">Focus on the vowel sounds and stress patterns. Listen carefully to the native pronunciation and try to mimic it as closely as possible.</p>
              </div>
            </div>
          </div>
        )}

        {/* Listening Module */}
        {module.type === 'listening' && (
          <div className="space-y-6">
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="font-medium text-gray-800 mb-4">Listen to the audio</h3>
              <div className="flex items-center space-x-4">
                <button 
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center hover:bg-blue-200 transition-colors"
                >
                  {isPlaying ? <Pause className="text-blue-600" size={20} /> : <Play className="text-blue-600" size={20} />}
                </button>
                <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500 rounded-full" style={{ width: '45%' }}></div>
                </div>
                <span className="text-sm text-gray-600">0:15 / 0:30</span>
                <button className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors">
                  <Volume2 className="text-gray-600" size={20} />
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-medium text-gray-800">Comprehension Questions</h3>
              <div>
                <p className="text-gray-700 mb-2">What greeting is used in the audio?</p>
                <div className="space-y-2">
                  {['Hello', 'Goodbye', 'Thank you', 'Sorry'].map((option, index) => (
                    <div key={index} className="flex items-center">
                      <input
                        type="radio"
                        id={`option-${index}`}
                        name="listening"
                        value={option}
                        checked={answers.listening === option}
                        onChange={(e) => handleAnswerChange('listening', e.target.value)}
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                      />
                      <label htmlFor={`option-${index}`} className="ml-2 block text-gray-700">
                        {option}
                      </label>
                    </div>
                  ))}
                </div>
              </div>
              
              {showAnswer && (
                <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
                  <h4 className="font-medium text-green-800 mb-2">Correct Answer</h4>
                  <p className="text-green-700">Hello</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row gap-4">
          <button 
            onClick={handlePrevious}
            disabled={currentIndex === 0}
            className="flex-1 px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
          >
            <ChevronLeft size={18} className="mr-2" />
            Previous
          </button>
          
          {!showAnswer ? (
            <button 
              onClick={handleSubmit}
              className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center"
            >
              Check Answer
            </button>
          ) : (
            <button 
              onClick={handleNext}
              disabled={currentIndex === module.content.words.length - 1}
              className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {currentIndex === module.content.words.length - 1 ? 'Finish' : 'Next'}
              {currentIndex !== module.content.words.length - 1 && <SkipForward size={18} className="ml-2" />}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Learning;
