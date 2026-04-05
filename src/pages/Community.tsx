import { useState, useEffect } from 'react';
import { Users, MessageSquare, Trophy, Globe, ChevronRight } from 'lucide-react';

const Community = () => {
  const [activeTab, setActiveTab] = useState('forums');
  const [forums, setForums] = useState<any[]>([]);
  const [leaderboard, setLeaderboard] = useState<any[]>([]);
  const [selectedLanguage, setSelectedLanguage] = useState('All');
  const [isLoading, setIsLoading] = useState(true);

  // Mock forum data for demo purposes
  const mockForums = [
    {
      id: '1',
      user_id: '1',
      user: { name: 'John Doe' },
      title: 'Best ways to practice pronunciation?',
      content: 'I\'m struggling with English pronunciation. Any tips or resources you recommend?',
      language: 'English',
      created_at: '2024-02-10T14:30:00Z',
      replies_count: 5
    },
    {
      id: '2',
      user_id: '2',
      user: { name: 'Jane Smith' },
      title: 'Japanese grammar question',
      content: 'Can someone explain the difference between wa and ga particles?',
      language: 'Japanese',
      created_at: '2024-02-09T09:15:00Z',
      replies_count: 8
    },
    {
      id: '3',
      user_id: '3',
      user: { name: 'David Kim' },
      title: 'Learning Hangul tips',
      content: 'Just started learning Korean. Any advice on mastering Hangul quickly?',
      language: 'Korean',
      created_at: '2024-02-08T16:45:00Z',
      replies_count: 3
    },
    {
      id: '4',
      user_id: '4',
      user: { name: 'Sarah Johnson' },
      title: 'English idioms help',
      content: 'What are some common English idioms and their meanings?',
      language: 'English',
      created_at: '2024-02-07T11:20:00Z',
      replies_count: 12
    }
  ];

  // Mock leaderboard data for demo purposes
  const mockLeaderboard = [
    {
      id: '1',
      name: 'John Doe',
      language_preference: 'English',
      completed_modules: 24,
      rank: 1
    },
    {
      id: '2',
      name: 'Jane Smith',
      language_preference: 'Japanese',
      completed_modules: 20,
      rank: 2
    },
    {
      id: '3',
      name: 'David Kim',
      language_preference: 'Korean',
      completed_modules: 18,
      rank: 3
    },
    {
      id: '4',
      name: 'Sarah Johnson',
      language_preference: 'English',
      completed_modules: 15,
      rank: 4
    },
    {
      id: '5',
      name: 'Michael Chen',
      language_preference: 'Japanese',
      completed_modules: 12,
      rank: 5
    }
  ];

  // Get unique languages for filter
  const languages = ['All', ...new Set(mockForums.map(post => post.language))];

  useEffect(() => {
    // Simulate API call to fetch community data
    const fetchCommunityData = async () => {
      setIsLoading(true);
      try {
        // In production, this would call the actual API
        await new Promise(resolve => setTimeout(resolve, 1000));
        setForums(mockForums);
        setLeaderboard(mockLeaderboard);
      } catch (error) {
        console.error('Error fetching community data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCommunityData();
  }, []);

  // Filter forums by language
  const filteredForums = selectedLanguage === 'All' 
    ? forums 
    : forums.filter(post => post.language === selectedLanguage);

  // Format date
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="bg-gradient-to-r from-blue-600 to-green-500 rounded-xl p-8 text-white shadow-lg">
        <h1 className="text-3xl font-bold mb-2">Community</h1>
        <p className="text-lg">Connect with fellow learners and compete on the leaderboard</p>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-md">
        <div className="flex border-b">
          <button
            onClick={() => setActiveTab('forums')}
            className={`flex-1 py-4 px-6 text-center font-medium transition-colors ${
              activeTab === 'forums'
                ? 'border-b-2 border-blue-600 text-blue-600'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            <div className="flex items-center justify-center">
              <MessageSquare size={18} className="mr-2" />
              Forums
            </div>
          </button>
          <button
            onClick={() => setActiveTab('leaderboard')}
            className={`flex-1 py-4 px-6 text-center font-medium transition-colors ${
              activeTab === 'leaderboard'
                ? 'border-b-2 border-blue-600 text-blue-600'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            <div className="flex items-center justify-center">
              <Trophy size={18} className="mr-2" />
              Leaderboard
            </div>
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-6">
          {/* Forums Tab */}
          {activeTab === 'forums' && (
            <div className="space-y-6">
              {/* Filter */}
              <div className="flex flex-wrap justify-between items-center">
                <h2 className="text-xl font-semibold text-gray-800">Discussion Forums</h2>
                <div className="relative">
                  <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                  <select
                    value={selectedLanguage}
                    onChange={(e) => setSelectedLanguage(e.target.value)}
                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  >
                    {languages.map(lang => (
                      <option key={lang} value={lang}>{lang}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Create Post Button */}
              <div className="text-right">
                <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center">
                  <MessageSquare size={16} className="mr-2" />
                  Create New Post
                </button>
              </div>

              {/* Forum Posts */}
              {isLoading ? (
                <div className="space-y-4">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="p-4 border border-gray-200 rounded-lg">
                      <div className="h-6 bg-gray-200 rounded animate-pulse mb-2"></div>
                      <div className="h-4 bg-gray-200 rounded animate-pulse mb-4 w-3/4"></div>
                      <div className="flex justify-between items-center">
                        <div className="h-4 bg-gray-200 rounded animate-pulse w-1/4"></div>
                        <div className="h-4 bg-gray-200 rounded animate-pulse w-1/4"></div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : filteredForums.length > 0 ? (
                <div className="space-y-4">
                  {filteredForums.map((post) => (
                    <div key={post.id} className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                      <h3 className="text-lg font-semibold text-gray-800 mb-2">{post.title}</h3>
                      <p className="text-gray-600 mb-4 line-clamp-2">{post.content}</p>
                      <div className="flex justify-between items-center">
                        <div className="flex items-center">
                          <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center mr-2">
                            <Users size={16} className="text-blue-600" />
                          </div>
                          <span className="text-sm text-gray-600">{post.user.name}</span>
                          <span className="mx-2 text-gray-400">•</span>
                          <span className="text-sm text-gray-600">{formatDate(post.created_at)}</span>
                          <span className="mx-2 text-gray-400">•</span>
                          <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                            {post.language}
                          </span>
                        </div>
                        <div className="flex items-center text-sm text-gray-600">
                          <MessageSquare size={14} className="mr-1" />
                          {post.replies_count} replies
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-gray-50 rounded-lg p-8 text-center">
                  <MessageSquare className="text-gray-400 mx-auto mb-4" size={48} />
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">No forum posts found</h3>
                  <p className="text-gray-600 mb-6">Be the first to start a discussion!</p>
                  <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                    Create New Post
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Leaderboard Tab */}
          {activeTab === 'leaderboard' && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-gray-800">Top Learners</h2>
              
              {isLoading ? (
                <div className="space-y-4">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="flex items-center p-4 border border-gray-200 rounded-lg">
                      <div className="w-8 h-8 bg-gray-200 rounded-full animate-pulse mr-4"></div>
                      <div className="flex-1">
                        <div className="h-4 bg-gray-200 rounded animate-pulse mb-1"></div>
                        <div className="h-3 bg-gray-200 rounded animate-pulse w-1/2"></div>
                      </div>
                      <div className="w-16 h-4 bg-gray-200 rounded animate-pulse"></div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-2">
                  {leaderboard.map((user) => (
                    <div key={user.id} className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-4 ${
                        user.rank === 1 ? 'bg-yellow-100 text-yellow-600' :
                        user.rank === 2 ? 'bg-gray-100 text-gray-600' :
                        user.rank === 3 ? 'bg-orange-100 text-orange-600' :
                        'bg-blue-100 text-blue-600'
                      }`}>
                        {user.rank}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-medium text-gray-800">{user.name}</h3>
                        <p className="text-sm text-gray-600">{user.language_preference} learner</p>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-gray-800">{user.completed_modules}</div>
                        <div className="text-xs text-gray-600">modules completed</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Community Guidelines */}
      <div className="bg-white rounded-xl p-6 shadow-md">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Community Guidelines</h2>
        <ul className="space-y-2 text-gray-600">
          <li className="flex items-start">
            <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
              <span className="text-green-600 text-xs font-medium">1</span>
            </div>
            <p>Be respectful and supportive of other learners</p>
          </li>
          <li className="flex items-start">
            <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
              <span className="text-green-600 text-xs font-medium">2</span>
            </div>
            <p>Use appropriate language and avoid offensive content</p>
          </li>
          <li className="flex items-start">
            <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
              <span className="text-green-600 text-xs font-medium">3</span>
            </div>
            <p>Stay on topic and keep discussions relevant to language learning</p>
          </li>
          <li className="flex items-start">
            <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
              <span className="text-green-600 text-xs font-medium">4</span>
            </div>
            <p>Help others by sharing your knowledge and experiences</p>
          </li>
          <li className="flex items-start">
            <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
              <span className="text-green-600 text-xs font-medium">5</span>
            </div>
            <p>Report any inappropriate content or behavior</p>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Community;
