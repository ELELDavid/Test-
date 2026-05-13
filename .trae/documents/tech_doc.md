## 1. Architecture Design

```mermaid
flowchart TD
    A[Frontend: React + TypeScript] --> B[Supabase Auth]
    A --> C[Supabase Database]
    A --> D[Supabase Storage]
    B --> E[PostgreSQL]
    C --> E
    D --> E
    A --> F[Web Speech API]
    A --> G[LocalStorage/Cookies]
```

## 2. Technology Description

- **Frontend**: React@18 + TypeScript + Vite@6
- **Styling**: TailwindCSS@3
- **State Management**: Zustand
- **Routing**: React Router DOM@6
- **Icons**: Lucide React
- **Backend**: Supabase (Auth, Database, Storage)
- **Third-party APIs**: Web Speech API (语音识别)

## 3. Route Definitions

| Route | Page Component | Purpose |
|-------|---------------|---------|
| `/` | HomePage | 首页，语言选择和课程推荐 |
| `/courses` | CoursesPage | 课程中心，展示所有课程 |
| `/courses/:id` | CourseDetailPage | 课程详情页 |
| `/learn/:courseId/:moduleId` | LearnPage | 学习模块页面 |
| `/progress` | ProgressPage | 学习进度和成就 |
| `/profile` | ProfilePage | 个人中心 |
| `/community` | CommunityPage | 社区交流 |
| `/login` | LoginPage | 登录页面 |
| `/register` | RegisterPage | 注册页面 |

## 4. API Definitions

### 4.1 Authentication APIs
- `signInWithEmail(email, password)` - 邮箱登录
- `signUpWithEmail(email, password)` - 邮箱注册
- `signInWithGoogle()` - Google OAuth登录
- `signOut()` - 退出登录

### 4.2 Course APIs
- `getCourses(language?, level?)` - 获取课程列表
- `getCourseById(id)` - 获取课程详情
- `getCourseModules(courseId)` - 获取课程模块

### 4.3 Learning APIs
- `getProgress(userId, courseId)` - 获取学习进度
- `updateProgress(userId, courseId, moduleId, data)` - 更新学习进度
- `getAchievements(userId)` - 获取用户成就

### 4.4 Community APIs
- `getPosts()` - 获取社区帖子
- `createPost(userId, content)` - 创建帖子
- `getComments(postId)` - 获取评论
- `createComment(postId, userId, content)` - 创建评论

## 5. Data Model

### 5.1 Data Model Diagram

```mermaid
erDiagram
    USER ||--o{ PROGRESS : has
    USER ||--o{ ACHIEVEMENT : has
    USER ||--o{ POST : creates
    USER ||--o{ COMMENT : creates
    COURSE ||--o{ MODULE : contains
    COURSE ||--o{ PROGRESS : tracks
    MODULE ||--o{ CONTENT : has
    POST ||--o{ COMMENT : has
    POST ||--o{ LIKE : has

    USER {
        uuid id PK
        varchar email
        varchar name
        varchar avatar_url
        timestamp created_at
        timestamp updated_at
    }

    COURSE {
        uuid id PK
        varchar language
        varchar level
        varchar title
        text description
        varchar cover_image
        int estimated_hours
        timestamp created_at
    }

    MODULE {
        uuid id PK
        uuid course_id FK
        varchar type
        varchar title
        text description
        int order
    }

    CONTENT {
        uuid id PK
        uuid module_id FK
        json data
        int order
    }

    PROGRESS {
        uuid id PK
        uuid user_id FK
        uuid course_id FK
        uuid module_id FK
        int completed_count
        float accuracy
        timestamp last_studied_at
        timestamp created_at
    }

    ACHIEVEMENT {
        uuid id PK
        uuid user_id FK
        varchar badge_id
        timestamp unlocked_at
    }

    POST {
        uuid id PK
        uuid user_id FK
        text content
        int likes_count
        timestamp created_at
    }

    COMMENT {
        uuid id PK
        uuid post_id FK
        uuid user_id FK
        text content
        timestamp created_at
    }

    LIKE {
        uuid id PK
        uuid post_id FK
        uuid user_id FK
        timestamp created_at
    }
```

### 5.2 Data Definition Language

```sql
-- Users table
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    name VARCHAR(100),
    avatar_url VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Courses table
CREATE TABLE courses (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    language VARCHAR(50) NOT NULL,
    level VARCHAR(20) NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    cover_image VARCHAR(255),
    estimated_hours INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Modules table
CREATE TABLE modules (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    course_id UUID REFERENCES courses(id) ON DELETE CASCADE,
    type VARCHAR(50) NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    "order" INT NOT NULL
);

-- Content table
CREATE TABLE content (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    module_id UUID REFERENCES modules(id) ON DELETE CASCADE,
    data JSONB NOT NULL,
    "order" INT NOT NULL
);

-- Progress table
CREATE TABLE progress (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    course_id UUID REFERENCES courses(id) ON DELETE CASCADE,
    module_id UUID REFERENCES modules(id) ON DELETE CASCADE,
    completed_count INT DEFAULT 0,
    accuracy FLOAT DEFAULT 0,
    last_studied_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Achievements table
CREATE TABLE achievements (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    badge_id VARCHAR(50) NOT NULL,
    unlocked_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Posts table
CREATE TABLE posts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    likes_count INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Comments table
CREATE TABLE comments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    post_id UUID REFERENCES posts(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Likes table
CREATE TABLE likes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    post_id UUID REFERENCES posts(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes
CREATE INDEX idx_courses_language_level ON courses(language, level);
CREATE INDEX idx_modules_course_id ON modules(course_id);
CREATE INDEX idx_progress_user_course ON progress(user_id, course_id);
CREATE INDEX idx_posts_created_at ON posts(created_at DESC);
CREATE INDEX idx_comments_post_id ON comments(post_id);
```

## 6. Component Structure

```
src/
├── components/
│   ├── common/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── Button.tsx
│   │   └── Card.tsx
│   ├── home/
│   │   ├── HeroSection.tsx
│   │   ├── CourseCard.tsx
│   │   └── ProgressOverview.tsx
│   ├── course/
│   │   ├── CourseList.tsx
│   │   └── CourseDetail.tsx
│   ├── learning/
│   │   ├── FlashCard.tsx
│   │   ├── GrammarExercise.tsx
│   │   ├── SpeakingPractice.tsx
│   │   └── ListeningExercise.tsx
│   ├── progress/
│   │   ├── AchievementBadge.tsx
│   │   └── StatisticsChart.tsx
│   └── community/
│       ├── PostList.tsx
│       ├── PostCard.tsx
│       └── CommentSection.tsx
├── pages/
│   ├── HomePage.tsx
│   ├── CoursesPage.tsx
│   ├── CourseDetailPage.tsx
│   ├── LearnPage.tsx
│   ├── ProgressPage.tsx
│   ├── ProfilePage.tsx
│   ├── CommunityPage.tsx
│   ├── LoginPage.tsx
│   └── RegisterPage.tsx
├── hooks/
│   ├── useAuth.ts
│   ├── useCourses.ts
│   ├── useProgress.ts
│   └── useCommunity.ts
├── store/
│   └── useStore.ts
├── utils/
│   ├── supabase.ts
│   └── helpers.ts
├── types/
│   └── index.ts
└── App.tsx
```

## 7. State Management

使用 Zustand 管理全局状态：

```typescript
interface AppState {
  user: User | null;
  currentLanguage: string;
  currentCourse: Course | null;
  progress: Progress[];
  achievements: Achievement[];
  
  setUser: (user: User | null) => void;
  setCurrentLanguage: (language: string) => void;
  setCurrentCourse: (course: Course | null) => void;
  addProgress: (progress: Progress) => void;
  addAchievement: (achievement: Achievement) => void;
}
```

## 8. Security Considerations

1. **Authentication**: 使用 Supabase Auth 处理用户认证，支持 JWT
2. **Row Level Security**: 在数据库层面设置 RLS 策略
3. **Input Sanitization**: 对用户输入进行验证和清理
4. **HTTPS**: 确保所有请求通过 HTTPS
5. **CORS**: 配置适当的 CORS 策略
