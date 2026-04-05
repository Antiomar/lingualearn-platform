import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Filter, Globe, Award, ChevronRight } from 'lucide-react';

const Courses = () => {
  const [courses, setCourses] = useState<any[]>([]);
  const [filteredCourses, setFilteredCourses] = useState<any[]>([]);
  const [filters, setFilters] = useState({
    language: 'All',
    level: 'All'
  });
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
    },
    {
      id: '00000000-0000-0000-0000-000000000004',
      title: 'English Intermediate',
      language: 'English',
      level: 'Intermediate',
      description: 'Improve your English with more complex grammar and vocabulary.',
      image_url: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Intermediate%20English%20language%20learning%20course%20cover%20with%20more%20complex%20concepts&image_size=square'
    },
    {
      id: '00000000-0000-0000-0000-000000000005',
      title: 'Japanese Intermediate',
      language: 'Japanese',
      level: 'Intermediate',
      description: 'Learn more advanced Japanese grammar and kanji.',
      image_url: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Intermediate%20Japanese%20language%20learning%20course%20cover%20with%20kanji%20characters&image_size=square'
    },
    {
      id: '00000000-0000-0000-0000-000000000006',
      title: 'Korean Intermediate',
      language: 'Korean',
      level: 'Intermediate',
      description: 'Master more complex Korean grammar and vocabulary.',
      image_url: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Intermediate%20Korean%20language%20learning%20course%20cover%20with%20complex%20Hangul&image_size=square'
    }
  ];

  // Get unique languages and levels for filters
  const languages = ['All', ...new Set(mockCourses.map(course => course.language))];
  const levels = ['All', ...new Set(mockCourses.map(course => course.level))];

  useEffect(() => {
    // Simulate API call to fetch courses
    const fetchCourses = async () => {
      setIsLoading(true);
      try {
        // In production, this would call the actual API
        await new Promise(resolve => setTimeout(resolve, 1000));
        setCourses(mockCourses);
        setFilteredCourses(mockCourses);
      } catch (error) {
        console.error('Error fetching courses:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCourses();
  }, []);

  useEffect(() => {
    // Filter courses based on selected filters
    let result = courses;
    
    if (filters.language !== 'All') {
      result = result.filter(course => course.language === filters.language);
    }
    
    if (filters.level !== 'All') {
      result = result.filter(course => course.level === filters.level);
    }
    
    setFilteredCourses(result);
  }, [filters, courses]);

  const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="bg-gradient-to-r from-blue-600 to-green-500 rounded-xl p-8 text-white shadow-lg">
        <h1 className="text-3xl font-bold mb-2">Explore Courses</h1>
        <p className="text-lg">Find the perfect language course for your level and interests</p>
      </div>

      {/* Filter Section */}
      <div className="bg-white rounded-xl p-6 shadow-md">
        <div className="flex items-center mb-4">
          <Filter className="text-blue-600 mr-2" size={20} />
          <h2 className="text-lg font-semibold text-gray-800">Filters</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="language" className="block text-sm font-medium text-gray-700 mb-1">
              Language
            </label>
            <div className="relative">
              <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <select
                id="language"
                name="language"
                value={filters.language}
                onChange={handleFilterChange}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              >
                {languages.map(lang => (
                  <option key={lang} value={lang}>{lang}</option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label htmlFor="level" className="block text-sm font-medium text-gray-700 mb-1">
              Level
            </label>
            <div className="relative">
              <Award className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <select
                id="level"
                name="level"
                value={filters.level}
                onChange={handleFilterChange}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              >
                {levels.map(level => (
                  <option key={level} value={level}>{level}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Courses Grid */}
      <section>
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Available Courses</h2>
        
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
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
        ) : filteredCourses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredCourses.map((course) => (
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
                    className="inline-block px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium flex items-center"
                  >
                    View Course
                    <ChevronRight size={16} className="ml-1" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl p-12 text-center shadow-md">
            <BookOpen className="text-gray-400 mx-auto mb-4" size={48} />
            <h3 className="text-xl font-semibold text-gray-800 mb-2">No courses found</h3>
            <p className="text-gray-600 mb-6">Try adjusting your filters to see more courses</p>
            <button 
              onClick={() => setFilters({ language: 'All', level: 'All' })}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Clear Filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
};

export default Courses;
