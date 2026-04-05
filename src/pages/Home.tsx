import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Flame, TrendingUp, Clock, Award, ChevronRight } from 'lucide-react';

const Home = () => {
  const [courses, setCourses] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Mock data for demo purposes
  const mockCourses = [
    {
      id: '00000000-0000-0000-0000-000000000001',
      title: 'English for Beginners',
      language: 'English',
      level: 'Beginner',
      description: 'Learn basic English vocabulary and grammar for everyday conversations.',
      image_url: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=English%20language%20learning%20course%20cover%20with%20simple%20vocabulary%20and%20friendly%20design&image_size=square'
    },
    {
      id: '00000000-0000-0000-0000-000000000002',
      title: 'Japanese Fundamentals',
      language: 'Japanese',
      level: 'Beginner',
      description: 'Master hiragana, katakana, and basic Japanese phrases.',
      image_url: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Japanese%20language%20learning%20course%20cover%20with%20hiragana%20characters&image_size=square'
    },
    {
      id: '00000000-0000-0000-0000-000000000003',
      title: 'Korean Essentials',
      language: 'Korean',
      level: 'Beginner',
      description: 'Learn Hangul and essential Korean vocabulary for daily use.',
      image_url: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Korean%20language%20learning%20course%20cover%20with%20Hangul%20characters&image_size=square'
    }
  ];

  // Mock user progress data
  const userProgress = {
    streak: 7,
    totalModules: 12,
    completedModules: 8,
    timeSpent: 120, // in minutes
    recentActivity: [
      { course: 'English for Beginners', module: 'Greetings', time: 'Today, 10:30 AM' },
      { course: 'Japanese Fundamentals', module: 'Hiragana Basics', time: 'Yesterday, 2:45 PM' },
      { course: 'English for Beginners', module: 'Basic Sentences', time: '2 days ago, 8:15 PM' }
    ]
  };

  useEffect(() => {
    // Simulate API call to fetch courses
    const fetchCourses = async () => {
      setIsLoading(true);
      try {
        // In production, this would call the actual API
        await new Promise(resolve => setTimeout(resolve, 1000));
        setCourses(mockCourses);
      } catch (error) {
        console.error('Error fetching courses:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCourses();
  }, []);

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-green-500 rounded-xl p-8 text-white shadow-lg">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-bold mb-4">Welcome to LinguaLearn</h1>
          <p className="text-xl mb-6">Your journey to mastering new languages starts here. Explore courses, track your progress, and join our community of learners.</p>
          <div className="flex flex-wrap gap-4">
            <Link to="/courses" className="px-6 py-3 bg-white text-blue-600 rounded-lg font-medium hover:bg-blue-50 transition-colors flex items-center">
              Explore Courses
              <ChevronRight size={18} className="ml-2" />
            </Link>
            <Link to="/progress" className="px-6 py-3 bg-transparent border border-white text-white rounded-lg font-medium hover:bg-white/10 transition-colors flex items-center">
              View Your Progress
              <ChevronRight size={18} className="ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Dashboard Overview */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Learning Streak */}
        <div className="bg-white rounded-xl p-6 shadow-md">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Learning Streak</h3>
            <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center">
              <Flame className="text-orange-500" size={20} />
            </div>
          </div>
          <div className="text-3xl font-bold text-orange-500 mb-2">{userProgress.streak}</div>
          <p className="text-gray-600">Days in a row</p>
        </div>

        {/* Progress */}
        <div className="bg-white rounded-xl p-6 shadow-md">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Course Progress</h3>
            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
              <TrendingUp className="text-blue-500" size={20} />
            </div>
          </div>
          <div className="text-3xl font-bold text-blue-500 mb-2">{Math.round((userProgress.completedModules / userProgress.totalModules) * 100)}%</div>
          <p className="text-gray-600">{userProgress.completedModules} of {userProgress.totalModules} modules</p>
        </div>

        {/* Time Spent */}
        <div className="bg-white rounded-xl p-6 shadow-md">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Time Spent</h3>
            <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
              <Clock className="text-green-500" size={20} />
            </div>
          </div>
          <div className="text-3xl font-bold text-green-500 mb-2">{userProgress.timeSpent}</div>
          <p className="text-gray-600">Minutes this week</p>
        </div>
      </section>

      {/* Recent Activity */}
      <section className="bg-white rounded-xl p-6 shadow-md">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Recent Activity</h2>
        <div className="space-y-4">
          {userProgress.recentActivity.map((activity, index) => (
            <div key={index} className="flex items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <BookOpen className="text-blue-500 mr-4" size={24} />
              <div className="flex-1">
                <h4 className="font-medium text-gray-800">{activity.course}</h4>
                <p className="text-gray-600">{activity.module}</p>
              </div>
              <p className="text-sm text-gray-500">{activity.time}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Recommended Courses */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-800">Recommended Courses</h2>
          <Link to="/courses" className="text-blue-600 hover:text-blue-500 font-medium flex items-center">
            View All
            <ChevronRight size={16} className="ml-1" />
          </Link>
        </div>
        
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-xl shadow-md overflow-hidden">
                <div className="h-48 bg-gray-200 animate-pulse"></div>
                <div className="p-6">
                  <div className="h-6 bg-gray-200 rounded mb-2 animate-pulse"></div>
                  <div className="h-4 bg-gray-200 rounded mb-4 animate-pulse"></div>
                  <div className="h-10 bg-gray-200 rounded animate-pulse"></div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {courses.map((course) => (
              <div key={course.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                <img 
                  src={course.image_url} 
                  alt={course.title} 
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="flex justify-between items-center mb-2">
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                      {course.language}
                    </span>
                    <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                      {course.level}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">{course.title}</h3>
                  <p className="text-gray-600 mb-4 line-clamp-2">{course.description}</p>
                  <Link 
                    to={`/course/${course.id}`} 
                    className="inline-block px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                  >
                    Start Learning
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Achievement Section */}
      <section className="bg-white rounded-xl p-6 shadow-md">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-800">Your Achievements</h2>
          <Link to="/progress" className="text-blue-600 hover:text-blue-500 font-medium flex items-center">
            View All
            <ChevronRight size={16} className="ml-1" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-gradient-to-br from-blue-50 to-green-50 rounded-lg p-4 text-center">
              <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-3">
                <Award className="text-blue-500" size={28} />
              </div>
              <h4 className="font-medium text-gray-800">First Lesson</h4>
              <p className="text-sm text-gray-500">Completed your first lesson</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
