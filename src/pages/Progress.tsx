import { useState, useEffect } from 'react';
import { Award, BarChart2, Clock, Flame, TrendingUp, ChevronRight } from 'lucide-react';

const Progress = () => {
  const [progress, setProgress] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Mock progress data for demo purposes
  const mockProgress = {
    streak: 12,
    totalModules: 48,
    completedModules: 24,
    timeSpent: 240, // in minutes
    weeklyProgress: [
      { day: 'Mon', minutes: 30 },
      { day: 'Tue', minutes: 45 },
      { day: 'Wed', minutes: 60 },
      { day: 'Thu', minutes: 20 },
      { day: 'Fri', minutes: 40 },
      { day: 'Sat', minutes: 25 },
      { day: 'Sun', minutes: 20 }
    ],
    courseProgress: [
      {
        id: '00000000-0000-0000-0000-000000000001',
        title: 'English for Beginners',
        completed: 8,
        total: 10,
        percentage: 80
      },
      {
        id: '00000000-0000-0000-0000-000000000002',
        title: 'Japanese Fundamentals',
        completed: 5,
        total: 12,
        percentage: 42
      },
      {
        id: '00000000-0000-0000-0000-000000000003',
        title: 'Korean Essentials',
        completed: 3,
        total: 10,
        percentage: 30
      }
    ],
    achievements: [
      {
        id: '1',
        name: 'First Lesson',
        description: 'Completed your first lesson',
        earnedAt: '2024-01-15',
        icon: '🎯'
      },
      {
        id: '2',
        name: 'Week Streak',
        description: 'Learned for 7 days in a row',
        earnedAt: '2024-01-22',
        icon: '🔥'
      },
      {
        id: '3',
        name: 'Vocabulary Master',
        description: 'Learned 50 new words',
        earnedAt: '2024-01-25',
        icon: '📚'
      },
      {
        id: '4',
        name: 'Grammar Guru',
        description: 'Completed 10 grammar exercises',
        earnedAt: '2024-01-30',
        icon: '📝'
      },
      {
        id: '5',
        name: 'Listening Pro',
        description: 'Completed 5 listening exercises',
        earnedAt: '2024-02-02',
        icon: '👂'
      },
      {
        id: '6',
        name: 'Speaking Star',
        description: 'Completed 5 speaking exercises',
        earnedAt: '2024-02-05',
        icon: '💬'
      }
    ]
  };

  useEffect(() => {
    // Simulate API call to fetch progress data
    const fetchProgressData = async () => {
      setIsLoading(true);
      try {
        // In production, this would call the actual API
        await new Promise(resolve => setTimeout(resolve, 1000));
        setProgress(mockProgress);
      } catch (error) {
        console.error('Error fetching progress data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProgressData();
  }, []);

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-40 bg-gray-200 rounded-xl animate-pulse"></div>
          ))}
        </div>
        <div className="h-64 bg-gray-200 rounded-xl animate-pulse"></div>
        <div className="h-80 bg-gray-200 rounded-xl animate-pulse"></div>
        <div className="h-64 bg-gray-200 rounded-xl animate-pulse"></div>
      </div>
    );
  }

  if (!progress) {
    return (
      <div className="bg-white rounded-xl p-12 text-center shadow-md">
        <BarChart2 className="text-gray-400 mx-auto mb-4" size={48} />
        <h3 className="text-xl font-semibold text-gray-800 mb-2">No progress data found</h3>
        <p className="text-gray-600 mb-6">Start learning to track your progress.</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="bg-gradient-to-r from-blue-600 to-green-500 rounded-xl p-8 text-white shadow-lg">
        <h1 className="text-3xl font-bold mb-2">Your Learning Progress</h1>
        <p className="text-lg">Track your journey and celebrate your achievements</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Learning Streak */}
        <div className="bg-white rounded-xl p-6 shadow-md">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Learning Streak</h3>
            <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center">
              <Flame className="text-orange-500" size={20} />
            </div>
          </div>
          <div className="text-3xl font-bold text-orange-500 mb-2">{progress.streak}</div>
          <p className="text-gray-600">Days in a row</p>
        </div>

        {/* Course Progress */}
        <div className="bg-white rounded-xl p-6 shadow-md">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Course Progress</h3>
            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
              <TrendingUp className="text-blue-500" size={20} />
            </div>
          </div>
          <div className="text-3xl font-bold text-blue-500 mb-2">{Math.round((progress.completedModules / progress.totalModules) * 100)}%</div>
          <p className="text-gray-600">{progress.completedModules} of {progress.totalModules} modules</p>
        </div>

        {/* Time Spent */}
        <div className="bg-white rounded-xl p-6 shadow-md">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Time Spent</h3>
            <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
              <Clock className="text-green-500" size={20} />
            </div>
          </div>
          <div className="text-3xl font-bold text-green-500 mb-2">{progress.timeSpent}</div>
          <p className="text-gray-600">Minutes this month</p>
        </div>
      </div>

      {/* Weekly Activity */}
      <div className="bg-white rounded-xl p-6 shadow-md">
        <h2 className="text-xl font-semibold text-gray-800 mb-6">Weekly Activity</h2>
        <div className="h-64">
          <div className="flex items-end justify-between h-full gap-2">
            {progress.weeklyProgress.map((day: any, index: number) => (
              <div key={index} className="flex flex-col items-center flex-1">
                <div 
                  className="w-full bg-blue-100 rounded-t-lg transition-all duration-300 hover:bg-blue-200"
                  style={{ height: `${(day.minutes / 60) * 100}%` }}
                ></div>
                <span className="text-sm text-gray-600 mt-2">{day.day}</span>
                <span className="text-xs text-gray-500">{day.minutes}m</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Course Progress */}
      <div className="bg-white rounded-xl p-6 shadow-md">
        <h2 className="text-xl font-semibold text-gray-800 mb-6">Course Progress</h2>
        <div className="space-y-6">
          {progress.courseProgress.map((course: any) => (
            <div key={course.id}>
              <div className="flex justify-between mb-2">
                <h3 className="font-medium text-gray-800">{course.title}</h3>
                <span className="text-sm text-gray-600">{course.completed} / {course.total} modules</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div 
                  className="bg-blue-600 h-2.5 rounded-full transition-all duration-500"
                  style={{ width: `${course.percentage}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Achievements */}
      <div className="bg-white rounded-xl p-6 shadow-md">
        <h2 className="text-xl font-semibold text-gray-800 mb-6">Your Achievements</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {progress.achievements.map((achievement: any) => (
            <div key={achievement.id} className="bg-gradient-to-br from-blue-50 to-green-50 rounded-lg p-4 border border-blue-100/50 hover:shadow-md transition-shadow">
              <div className="flex items-center mb-3">
                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mr-4">
                  <span className="text-2xl">{achievement.icon}</span>
                </div>
                <h3 className="font-medium text-gray-800">{achievement.name}</h3>
              </div>
              <p className="text-sm text-gray-600 mb-2">{achievement.description}</p>
              <p className="text-xs text-gray-500">Earned on {achievement.earnedAt}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Learning Goals */}
      <div className="bg-white rounded-xl p-6 shadow-md">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-800">Learning Goals</h2>
          <button className="text-blue-600 hover:text-blue-700 font-medium flex items-center">
            Set Goals
            <ChevronRight size={16} className="ml-1" />
          </button>
        </div>
        <div className="space-y-4">
          <div className="flex items-center p-3 bg-gray-50 rounded-lg">
            <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center mr-3">
              <span className="text-blue-600 font-medium">1</span>
            </div>
            <div className="flex-1">
              <h3 className="font-medium text-gray-800">Complete English course</h3>
              <p className="text-sm text-gray-600">80% complete</p>
            </div>
            <div className="w-16">
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-600 h-2 rounded-full" style={{ width: '80%' }}></div>
              </div>
            </div>
          </div>
          <div className="flex items-center p-3 bg-gray-50 rounded-lg">
            <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center mr-3">
              <span className="text-green-600 font-medium">2</span>
            </div>
            <div className="flex-1">
              <h3 className="font-medium text-gray-800">Learn 100 new words</h3>
              <p className="text-sm text-gray-600">50% complete</p>
            </div>
            <div className="w-16">
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-600 h-2 rounded-full" style={{ width: '50%' }}></div>
              </div>
            </div>
          </div>
          <div className="flex items-center p-3 bg-gray-50 rounded-lg">
            <div className="w-6 h-6 rounded-full bg-orange-100 flex items-center justify-center mr-3">
              <span className="text-orange-600 font-medium">3</span>
            </div>
            <div className="flex-1">
              <h3 className="font-medium text-gray-800">Study 5 hours per week</h3>
              <p className="text-sm text-gray-600">60% complete</p>
            </div>
            <div className="w-16">
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-orange-600 h-2 rounded-full" style={{ width: '60%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Progress;
