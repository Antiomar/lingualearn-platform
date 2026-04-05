## 1. Architecture Design
```mermaid
flowchart TD
    Frontend[Frontend: React + TailwindCSS] --> Backend[Backend: Express.js + Node.js]
    Frontend --> Supabase[Supabase: Auth + Database]
    Backend --> Supabase
    Backend --> External[External Services: Speech-to-Text API]
```

## 2. Technology Description
- **Frontend**: React@18 + tailwindcss@3 + vite
- **Initialization Tool**: vite-init
- **Backend**: Express@4 + Node.js
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Storage**: Supabase Storage (for audio files)
- **External Services**: Speech-to-Text API for pronunciation assessment

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | Home page with dashboard |
| /courses | Course catalog |
| /course/:id | Course details and learning modules |
| /progress | Learning progress and statistics |
| /community | Community forums and leaderboards |
| /profile | User profile and settings |
| /register | User registration |
| /login | User login |
| /reset-password | Password reset |

## 4. API Definitions
### 4.1 Backend API Endpoints

#### Authentication
- **POST /api/auth/register**: Register new user
- **POST /api/auth/login**: User login
- **POST /api/auth/reset-password**: Reset password
- **GET /api/auth/me**: Get current user information

#### Courses
- **GET /api/courses**: Get all courses (filterable by language and level)
- **GET /api/courses/:id**: Get course details
- **GET /api/courses/:id/modules**: Get course modules

#### Progress
- **GET /api/progress**: Get user progress
- **POST /api/progress**: Update user progress
- **GET /api/progress/achievements**: Get user achievements

#### Community
- **GET /api/community/forums**: Get forum threads
- **POST /api/community/forums**: Create forum thread
- **GET /api/community/leaderboard**: Get leaderboard data

### 4.2 Data Transfer Objects (DTOs)

#### User
```typescript
interface User {
  id: string;
  email: string;
  name: string;
  languagePreference: string;
  proficiencyLevel: string;
  isPremium: boolean;
  createdAt: string;
}
```

#### Course
```typescript
interface Course {
  id: string;
  title: string;
  language: string;
  level: string;
  description: string;
  imageUrl: string;
  modules: Module[];
}
```

#### Module
```typescript
interface Module {
  id: string;
  courseId: string;
  type: 'vocabulary' | 'grammar' | 'oral' | 'listening';
  title: string;
  content: any;
  order: number;
}
```

#### Progress
```typescript
interface Progress {
  id: string;
  userId: string;
  courseId: string;
  moduleId: string;
  completed: boolean;
  score: number;
  lastAccessed: string;
}
```

## 5. Server Architecture Diagram
```mermaid
flowchart TD
    Client[Frontend Client] --> API[API Routes]
    API --> Controller[Controllers]
    Controller --> Service[Services]
    Service --> Repository[Repositories]
    Repository --> Database[Supabase Database]
    Service --> ExternalAPI[External APIs]
```

## 6. Data Model
### 6.1 Data Model Definition
```mermaid
erDiagram
    USERS ||--o{ PROGRESS : has
    USERS ||--o{ ACHIEVEMENTS : has
    USERS ||--o{ FORUM_POSTS : creates
    COURSES ||--o{ MODULES : contains
    COURSES ||--o{ PROGRESS : tracks
    MODULES ||--o{ PROGRESS : tracks
    FORUM_POSTS ||--o{ FORUM_REPLIES : has
```

### 6.2 Data Definition Language

#### Users Table
```sql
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
```

#### Courses Table
```sql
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
```

#### Modules Table
```sql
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
```

#### Progress Table
```sql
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
```

#### Achievements Table
```sql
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
```

#### Forum Posts Table
```sql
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
```

#### Forum Replies Table
```sql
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
```

### 6.3 Initial Data

#### Sample Courses
```sql
INSERT INTO courses (id, title, language, level, description, image_url) VALUES
('00000000-0000-0000-0000-000000000001', 'English for Beginners', 'English', 'Beginner', 'Learn basic English vocabulary and grammar for everyday conversations.', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=English%20language%20learning%20course%20cover%20with%20simple%20vocabulary%20and%20friendly%20design&image_size=square'),
('00000000-0000-0000-0000-000000000002', 'Japanese Fundamentals', 'Japanese', 'Beginner', 'Master hiragana, katakana, and basic Japanese phrases.', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Japanese%20language%20learning%20course%20cover%20with%20hiragana%20characters&image_size=square'),
('00000000-0000-0000-0000-000000000003', 'Korean Essentials', 'Korean', 'Beginner', 'Learn Hangul and essential Korean vocabulary for daily use.', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Korean%20language%20learning%20course%20cover%20with%20Hangul%20characters&image_size=square');
```

#### Sample Modules
```sql
INSERT INTO modules (id, course_id, type, title, content, "order") VALUES
('10000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000001', 'vocabulary', 'Greetings', '{"words": [{"word": "Hello", "translation": "你好", "example": "Hello, how are you?"}, {"word": "Goodbye", "translation": "再见", "example": "Goodbye, see you tomorrow!"}]}', 1),
('10000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000000001', 'grammar', 'Basic Sentences', '{"rules": [{"rule": "Subject + Verb + Object", "examples": ["I eat apples", "She drinks water"]}]}', 2),
('10000000-0000-0000-0000-000000000003', '00000000-0000-0000-0000-000000000002', 'vocabulary', 'Hiragana Basics', '{"characters": [{"char": "あ", "pronunciation": "a", "example": "あさ (asa) - morning"}, {"char": "い", "pronunciation": "i", "example": "いぬ (inu) - dog"}]}', 1),
('10000000-0000-0000-0000-000000000004', '00000000-0000-0000-0000-000000000003', 'vocabulary', 'Hangul Basics', '{"characters": [{"char": "ㅏ", "pronunciation": "a", "example": "아버지 (abeoji) - father"}, {"char": "ㅣ", "pronunciation": "i", "example": "이것 (igeot) - this"}]}', 1);
```