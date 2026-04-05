-- Create Users Table
CREATE TABLE users (
  id UUID PRIMARY KEY REFERENCES auth.users(id),
  email TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  language_preference TEXT NOT NULL,
  proficiency_level TEXT NOT NULL,
  is_premium BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

GRANT SELECT ON users TO anon;
GRANT ALL PRIVILEGES ON users TO authenticated;

-- Create Courses Table
CREATE TABLE courses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  language TEXT NOT NULL,
  level TEXT NOT NULL,
  description TEXT NOT NULL,
  image_url TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

GRANT SELECT ON courses TO anon;
GRANT ALL PRIVILEGES ON courses TO authenticated;

-- Create Modules Table
CREATE TABLE modules (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id UUID REFERENCES courses(id),
  type TEXT NOT NULL CHECK (type IN ('vocabulary', 'grammar', 'oral', 'listening')),
  title TEXT NOT NULL,
  content JSONB NOT NULL,
  "order" INTEGER NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

GRANT SELECT ON modules TO anon;
GRANT ALL PRIVILEGES ON modules TO authenticated;

-- Create Progress Table
CREATE TABLE progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  course_id UUID REFERENCES courses(id),
  module_id UUID REFERENCES modules(id),
  completed BOOLEAN DEFAULT false,
  score INTEGER,
  last_accessed TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

GRANT SELECT ON progress TO authenticated;
GRANT ALL PRIVILEGES ON progress TO authenticated;

-- Create Achievements Table
CREATE TABLE achievements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  type TEXT NOT NULL,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  earned_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

GRANT SELECT ON achievements TO authenticated;
GRANT ALL PRIVILEGES ON achievements TO authenticated;

-- Create Forum Posts Table
CREATE TABLE forum_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  language TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

GRANT SELECT ON forum_posts TO anon;
GRANT ALL PRIVILEGES ON forum_posts TO authenticated;

-- Create Forum Replies Table
CREATE TABLE forum_replies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id UUID REFERENCES forum_posts(id),
  user_id UUID REFERENCES users(id),
  content TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

GRANT SELECT ON forum_replies TO anon;
GRANT ALL PRIVILEGES ON forum_replies TO authenticated;

-- Insert Sample Courses
INSERT INTO courses (id, title, language, level, description, image_url) VALUES
('00000000-0000-0000-0000-000000000001', 'English for Beginners', 'English', 'Beginner', 'Learn basic English vocabulary and grammar for everyday conversations.', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=English%20language%20learning%20course%20cover%20with%20simple%20vocabulary%20and%20friendly%20design&image_size=square'),
('00000000-0000-0000-0000-000000000002', 'Japanese Fundamentals', 'Japanese', 'Beginner', 'Master hiragana, katakana, and basic Japanese phrases.', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Japanese%20language%20learning%20course%20cover%20with%20hiragana%20characters&image_size=square'),
('00000000-0000-0000-0000-000000000003', 'Korean Essentials', 'Korean', 'Beginner', 'Learn Hangul and essential Korean vocabulary for daily use.', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Korean%20language%20learning%20course%20cover%20with%20Hangul%20characters&image_size=square');

-- Insert Sample Modules
INSERT INTO modules (id, course_id, type, title, content, "order") VALUES
('10000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000001', 'vocabulary', 'Greetings', '{"words": [{"word": "Hello", "translation": "你好", "example": "Hello, how are you?"}, {"word": "Goodbye", "translation": "再见", "example": "Goodbye, see you tomorrow!"}]}', 1),
('10000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000000001', 'grammar', 'Basic Sentences', '{"rules": [{"rule": "Subject + Verb + Object", "examples": ["I eat apples", "She drinks water"]}]}', 2),
('10000000-0000-0000-0000-000000000003', '00000000-0000-0000-0000-000000000002', 'vocabulary', 'Hiragana Basics', '{"characters": [{"char": "あ", "pronunciation": "a", "example": "あさ (asa) - morning"}, {"char": "い", "pronunciation": "i", "example": "いぬ (inu) - dog"}]}', 1),
('10000000-0000-0000-0000-000000000004', '00000000-0000-0000-0000-000000000003', 'vocabulary', 'Hangul Basics', '{"characters": [{"char": "ㅏ", "pronunciation": "a", "example": "아버지 (abeoji) - father"}, {"char": "ㅣ", "pronunciation": "i", "example": "이것 (igeot) - this"}]}', 1);
