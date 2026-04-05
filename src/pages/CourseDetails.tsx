import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { BookOpen, ChevronLeft, Play, Book, MessageSquare, Headphones, Mic, CheckCircle } from 'lucide-react';

const CourseDetails = () => {
  const { id } = useParams<{ id: string }>();
  const [course, setCourse] = useState<any>(null);
  const [modules, setModules] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Mock data for demo purposes
  const mockCourse = {
    id: '00000000-0000-0000-0000-000000000001',
    title: 'English for Beginners',
    language: 'English',
    level: 'Beginner',
    description: 'Learn basic English vocabulary and grammar for everyday conversations. This course is designed for absolute beginners with no prior knowledge of English.',
    image_url: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=English%20language%20learning%20course%20cover%20with%20simple%20vocabulary%20and%20friendly%20design&image_size=square',
    totalModules: 10,
    estimatedTime: '10 hours',
    rating: 4.8
  };

  const mockModules = [
    {
      id: '10000000-0000-0000-0000-000000000001',
      course_id: '00000000-0000-0000-0000-000000000001',
      type: 'vocabulary',
      title: 'Greetings',
      content: { words: [{ word: 'Hello', translation: '你好', example: 'Hello, how are you?' }, { word: 'Goodbye', translation: '再见', example: 'Goodbye, see you tomorrow!' }] },
      order: 1,
      completed: true
    },
    {
      id: '10000000-0000-0000-0000-000000000002',
      course_id: '00000000-0000-0000-0000-000000000001',
      type: 'grammar',
      title: 'Basic Sentences',
      content: { rules: [{ rule: 'Subject + Verb + Object', examples: ['I eat apples', 'She drinks water'] }] },
      order: 2,
      completed: false
    },
    {
      id: '10000000-0000-0000-0000-000000000003',
      course_id: '00000000-0000-0000-0000-000000000001',
      type: 'oral',
      title: 'Pronunciation Practice',
      content: { exercises: [{ word: 'Hello', audio: 'hello.mp3' }, { word: 'Goodbye', audio: 'goodbye.mp3' }] },
      order: 3,
      completed: false
    },
    {
      id: '10000000-0000-0000-0000-000000000004',
      course_id: '00000000-0000-0000-0000-000000000001',
      type: 'listening',
      title: 'Listening Comprehension',
      content: { exercises: [{ audio: 'greetings.mp3', questions: ['What is the greeting used in the audio?'] }] },
      order: 4,
      completed: false
    }
  ];

  useEffect(() => {
    // Simulate API call to fetch course details and modules
    const fetchCourseDetails = async () => {
      setIsLoading(true);
      try {
        // In production, this would call the actual API
        await new Promise(resolve => setTimeout(resolve, 1000));
        setCourse(mockCourse);
        setModules(mockModules);
      } catch (error) {
        console.error('Error fetching course details:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCourseDetails();
  }, [id]);

  // Get module icon based on type
  const getModuleIcon = (type: string) => {
    switch (type) {
      case 'vocabulary':
        return Book;
      case 'grammar':
        return MessageSquare;
      case 'oral':
        return Mic;
      case 'listening':
        return Headphones;
      default:
        return BookOpen;
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="h-48 bg-gray-200 rounded-xl animate-pulse"></div>
        <div className="space-y-4">
          <div className="h-8 bg-gray-200 rounded animate-pulse"></div>
          <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
          <div className="h-4 bg-gray-200 rounded animate-pulse w-3/4"></div>
        </div>
        <div className="h-12 bg-gray-200 rounded-xl animate-pulse"></div>
        <div className="space-y-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-16 bg-gray-200 rounded-lg animate-pulse"></div>
          ))}
        </div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="bg-white rounded-xl p-12 text-center shadow-md">
        <BookOpen className="text-gray-400 mx-auto mb-4" size={48} />
        <h3 className="text-xl font-semibold text-gray-800 mb-2">Course not found</h3>
        <p className="text-gray-600 mb-6">The course you're looking for doesn't exist or has been removed.</p>
        <Link 
          to="/courses" 
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Back to Courses
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Course Header */}
      <div className="relative">
        <div className="h-64 md:h-80 bg-gray-300 rounded-xl overflow-hidden">
          <img 
            src={course.image_url} 
            alt={course.title} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
            <div className="p-6 text-white">
              <Link to="/courses" className="flex items-center text-white/80 hover:text-white mb-4">
                <ChevronLeft size={20} className="mr-2" />
                Back to Courses
              </Link>
              <h1 className="text-3xl md:text-4xl font-bold mb-2">{course.title}</h1>
              <div className="flex flex-wrap gap-3 mb-2">
                <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium">
                  {course.language}
                </span>
                <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium">
                  {course.level}
                </span>
                <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium">
                  {course.totalModules} modules
                </span>
                <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium">
                  {course.estimatedTime}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Course Description */}
      <div className="bg-white rounded-xl p-6 shadow-md">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">About This Course</h2>
        <p className="text-gray-600 mb-6">{course.description}</p>
        <div className="flex flex-wrap gap-4">
          <div className="flex items-center">
            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center mr-3">
              <BookOpen className="text-blue-500" size={20} />
            </div>
            <div>
              <h3 className="font-medium text-gray-800">{course.totalModules} Modules</h3>
              <p className="text-sm text-gray-600">Comprehensive lessons</p>
            </div>
          </div>
          <div className="flex items-center">
            <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center mr-3">
              <Play className="text-green-500" size={20} />
            </div>
            <div>
              <h3 className="font-medium text-gray-800">{course.estimatedTime}</h3>
              <p className="text-sm text-gray-600">Total learning time</p>
            </div>
          </div>
          <div className="flex items-center">
            <div className="w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center mr-3">
              <svg className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            </div>
            <div>
              <h3 className="font-medium text-gray-800">{course.rating}</h3>
              <p className="text-sm text-gray-600">Course rating</p>
            </div>
          </div>
        </div>
      </div>

      {/* Course Modules */}
      <div className="bg-white rounded-xl p-6 shadow-md">
        <h2 className="text-xl font-semibold text-gray-800 mb-6">Course Modules</h2>
        <div className="space-y-4">
          {modules.map((module) => {
            const Icon = getModuleIcon(module.type);
            return (
              <div key={module.id} className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center mr-4">
                  <Icon className="text-blue-500" size={20} />
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-gray-800">{module.title}</h3>
                  <p className="text-sm text-gray-500">{module.type.charAt(0).toUpperCase() + module.type.slice(1)} module</p>
                </div>
                <div className="flex items-center">
                  {module.completed ? (
                    <CheckCircle className="text-green-500 mr-2" size={20} />
                  ) : (
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
                      Start
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CourseDetails;
