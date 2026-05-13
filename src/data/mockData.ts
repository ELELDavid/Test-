import { Course, Module, Content, Badge, Post, Comment, Language, Level } from '../types';

export const languages: { code: Language; name: string; flag: string }[] = [
  { code: 'english', name: '英语', flag: '🇺🇸' },
  { code: 'japanese', name: '日语', flag: '🇯🇵' },
  { code: 'korean', name: '韩语', flag: '🇰🇷' },
];

export const levels: { code: Level; name: string; color: string }[] = [
  { code: 'beginner', name: '入门', color: 'bg-green-100 text-green-700' },
  { code: 'intermediate', name: '中级', color: 'bg-yellow-100 text-yellow-700' },
  { code: 'advanced', name: '高级', color: 'bg-red-100 text-red-700' },
];

export const courses: Course[] = [
  {
    id: '1',
    language: 'english',
    level: 'beginner',
    title: '英语入门基础',
    description: '从零开始学习英语，掌握基础词汇和日常对话',
    cover_image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400',
    estimated_hours: 40,
    created_at: '2024-01-01',
  },
  {
    id: '2',
    language: 'english',
    level: 'intermediate',
    title: '英语进阶语法',
    description: '深入学习英语语法，提升写作和表达能力',
    cover_image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400',
    estimated_hours: 60,
    created_at: '2024-01-02',
  },
  {
    id: '3',
    language: 'english',
    level: 'advanced',
    title: '商务英语精通',
    description: '掌握商务场景英语，提升职场竞争力',
    cover_image: 'https://images.unsplash.com/photo-1544620347-c4fd215305ad?w=400',
    estimated_hours: 80,
    created_at: '2024-01-03',
  },
  {
    id: '4',
    language: 'japanese',
    level: 'beginner',
    title: '日语五十音入门',
    description: '学习日语基础发音和假名书写',
    cover_image: 'https://images.unsplash.com/photo-1544551763-dbf427eff80b?w=400',
    estimated_hours: 30,
    created_at: '2024-01-04',
  },
  {
    id: '5',
    language: 'japanese',
    level: 'intermediate',
    title: '日语日常会话',
    description: '掌握日常对话，轻松应对日本旅行',
    cover_image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400',
    estimated_hours: 50,
    created_at: '2024-01-05',
  },
  {
    id: '6',
    language: 'japanese',
    level: 'advanced',
    title: '日语N2考级冲刺',
    description: '系统备考JLPT N2考试',
    cover_image: 'https://images.unsplash.com/photo-1537727116368-1052182646ab?w=400',
    estimated_hours: 100,
    created_at: '2024-01-06',
  },
  {
    id: '7',
    language: 'korean',
    level: 'beginner',
    title: '韩语入门学习',
    description: '从零开始学习韩语，掌握发音基础',
    cover_image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=400',
    estimated_hours: 35,
    created_at: '2024-01-07',
  },
  {
    id: '8',
    language: 'korean',
    level: 'intermediate',
    title: '韩剧韩语学习',
    description: '通过韩剧学习实用韩语表达',
    cover_image: 'https://images.unsplash.com/photo-1513407030348-c983a97b98d8?w=400',
    estimated_hours: 55,
    created_at: '2024-01-08',
  },
  {
    id: '9',
    language: 'korean',
    level: 'advanced',
    title: '韩语TOPIK高级',
    description: '备考TOPIK高级考试，提升韩语能力',
    cover_image: 'https://images.unsplash.com/photo-1544551763-dbf427eff80b?w=400',
    estimated_hours: 90,
    created_at: '2024-01-09',
  },
];

export const modules: Module[] = [
  { id: 'm1', course_id: '1', type: 'vocabulary', title: '基础词汇', description: '学习日常基础词汇', order: 1 },
  { id: 'm2', course_id: '1', type: 'grammar', title: '基础语法', description: '学习英语基础语法', order: 2 },
  { id: 'm3', course_id: '1', type: 'speaking', title: '日常对话', description: '练习日常英语口语', order: 3 },
  { id: 'm4', course_id: '1', type: 'listening', title: '听力入门', description: '提升英语听力能力', order: 4 },
  { id: 'm5', course_id: '4', type: 'vocabulary', title: '五十音学习', description: '学习日语五十音', order: 1 },
  { id: 'm6', course_id: '4', type: 'grammar', title: '基础句型', description: '学习日语基础句型', order: 2 },
  { id: 'm7', course_id: '4', type: 'speaking', title: '简单对话', description: '练习简单日语对话', order: 3 },
  { id: 'm8', course_id: '4', type: 'listening', title: '日语听力', description: '提升日语听力', order: 4 },
  { id: 'm9', course_id: '7', type: 'vocabulary', title: '韩语字母', description: '学习韩语字母发音', order: 1 },
  { id: 'm10', course_id: '7', type: 'grammar', title: '基础语法', description: '学习韩语基础语法', order: 2 },
  { id: 'm11', course_id: '7', type: 'speaking', title: '日常口语', description: '练习韩语日常口语', order: 3 },
  { id: 'm12', course_id: '7', type: 'listening', title: '韩语听力', description: '提升韩语听力', order: 4 },
];

export const contents: Content[] = [
  {
    id: 'c1',
    module_id: 'm1',
    order: 1,
    data: { word: 'Hello', meaning: '你好', pronunciation: '/həˈloʊ/', example: 'Hello, how are you?' },
  },
  {
    id: 'c2',
    module_id: 'm1',
    order: 2,
    data: { word: 'Goodbye', meaning: '再见', pronunciation: '/ɡʊdˈbaɪ/', example: 'Goodbye, see you tomorrow.' },
  },
  {
    id: 'c3',
    module_id: 'm1',
    order: 3,
    data: { word: 'Thank you', meaning: '谢谢', pronunciation: '/θæŋk juː/', example: 'Thank you very much.' },
  },
  {
    id: 'c4',
    module_id: 'm1',
    order: 4,
    data: { word: 'Please', meaning: '请', pronunciation: '/pliːz/', example: 'Please sit down.' },
  },
  {
    id: 'c5',
    module_id: 'm1',
    order: 5,
    data: { word: 'Sorry', meaning: '对不起', pronunciation: '/ˈsɑːri/', example: 'I am sorry.' },
  },
  {
    id: 'c6',
    module_id: 'm2',
    order: 1,
    data: {
      rule: '一般现在时',
      explanation: '表示经常性、习惯性的动作或状态',
      examples: [
        { sentence: 'I eat breakfast every morning.', translation: '我每天早上吃早餐。' },
        { sentence: 'She reads books in the evening.', translation: '她晚上读书。' },
      ],
      exercises: [
        { question: 'He ____ to school every day.', options: ['go', 'goes', 'going', 'went'], answer: 1 },
        { question: 'They ____ English well.', options: ['speak', 'speaks', 'speaking', 'spoke'], answer: 0 },
      ],
    },
  },
  {
    id: 'c7',
    module_id: 'm3',
    order: 1,
    data: { text: 'Hello, my name is John. Nice to meet you.' },
  },
  {
    id: 'c8',
    module_id: 'm3',
    order: 2,
    data: { text: 'How are you today? I am fine, thank you.' },
  },
  {
    id: 'c9',
    module_id: 'm4',
    order: 1,
    data: {
      audio_url: '',
      text: 'Hello everyone, welcome to our language learning platform. Today we will learn some basic greetings.',
      questions: [
        { question: 'What is the topic of today\'s lesson?', options: ['Food', 'Greetings', 'Travel', 'Work'], answer: 1 },
        { question: 'Who is the lesson for?', options: ['Teachers', 'Everyone', 'Children', 'Business people'], answer: 1 },
      ],
    },
  },
  {
    id: 'c10',
    module_id: 'm5',
    order: 1,
    data: { word: 'あ', meaning: 'a', pronunciation: '/a/', example: 'ありがとう' },
  },
  {
    id: 'c11',
    module_id: 'm5',
    order: 2,
    data: { word: 'い', meaning: 'i', pronunciation: '/i/', example: 'います' },
  },
  {
    id: 'c12',
    module_id: 'm5',
    order: 3,
    data: { word: 'う', meaning: 'u', pronunciation: '/u/', example: 'うみ' },
  },
  {
    id: 'c13',
    module_id: 'm5',
    order: 4,
    data: { word: 'え', meaning: 'e', pronunciation: '/e/', example: 'えき' },
  },
  {
    id: 'c14',
    module_id: 'm5',
    order: 5,
    data: { word: 'お', meaning: 'o', pronunciation: '/o/', example: 'おはよう' },
  },
  {
    id: 'c15',
    module_id: 'm9',
    order: 1,
    data: { word: '가', meaning: 'ga', pronunciation: '/ɡa/', example: '가다' },
  },
  {
    id: 'c16',
    module_id: 'm9',
    order: 2,
    data: { word: '나', meaning: 'na', pronunciation: '/na/', example: '나다' },
  },
  {
    id: 'c17',
    module_id: 'm9',
    order: 3,
    data: { word: '다', meaning: 'da', pronunciation: '/da/', example: '다르다' },
  },
];

export const badges: Badge[] = [
  { id: 'b1', name: '初学者', description: '完成第一次学习', icon: '🌟', requirement: 1 },
  { id: 'b2', name: '坚持者', description: '连续学习7天', icon: '🔥', requirement: 7 },
  { id: 'b3', name: '词汇达人', description: '学习100个单词', icon: '📚', requirement: 100 },
  { id: 'b4', name: '语法高手', description: '完成50道语法题', icon: '✅', requirement: 50 },
  { id: 'b5', name: '口语新星', description: '完成10次口语练习', icon: '🎤', requirement: 10 },
  { id: 'b6', name: '听力专家', description: '完成20次听力练习', icon: '👂', requirement: 20 },
  { id: 'b7', name: '学习狂人', description: '累计学习100小时', icon: '🏆', requirement: 100 },
  { id: 'b8', name: '社区活跃者', description: '发布10篇帖子', icon: '💬', requirement: 10 },
];

export const mockPosts: Post[] = [
  {
    id: 'p1',
    user_id: 'u1',
    user: { id: 'u1', email: 'user1@example.com', name: '小明', avatar_url: '', created_at: '2024-01-01', updated_at: '2024-01-01' },
    content: '今天开始学习日语五十音，感觉平假名比片假名容易记一些！大家有什么好的记忆方法吗？',
    likes_count: 12,
    created_at: '2024-01-10',
    liked: false,
  },
  {
    id: 'p2',
    user_id: 'u2',
    user: { id: 'u2', email: 'user2@example.com', name: '小红', avatar_url: '', created_at: '2024-01-02', updated_at: '2024-01-02' },
    content: '刚刚完成了英语入门课程，感觉进步很大！推荐大家也来试试这个平台。',
    likes_count: 25,
    created_at: '2024-01-09',
    liked: true,
  },
  {
    id: 'p3',
    user_id: 'u3',
    user: { id: 'u3', email: 'user3@example.com', name: '小李', avatar_url: '', created_at: '2024-01-03', updated_at: '2024-01-03' },
    content: '韩语发音真的太难了，特别是收音部分。有没有小伙伴一起组队学习？',
    likes_count: 8,
    created_at: '2024-01-08',
    liked: false,
  },
];

export const mockComments: Comment[] = [
  {
    id: 'cm1',
    post_id: 'p1',
    user_id: 'u2',
    user: { id: 'u2', email: 'user2@example.com', name: '小红', avatar_url: '', created_at: '2024-01-02', updated_at: '2024-01-02' },
    content: '我觉得可以边写边念，多练习几次就记住了！',
    created_at: '2024-01-10',
  },
  {
    id: 'cm2',
    post_id: 'p1',
    user_id: 'u3',
    user: { id: 'u3', email: 'user3@example.com', name: '小李', avatar_url: '', created_at: '2024-01-03', updated_at: '2024-01-03' },
    content: '推荐使用记忆卡片APP，效果很好！',
    created_at: '2024-01-10',
  },
  {
    id: 'cm3',
    post_id: 'p2',
    user_id: 'u1',
    user: { id: 'u1', email: 'user1@example.com', name: '小明', avatar_url: '', created_at: '2024-01-01', updated_at: '2024-01-01' },
    content: '恭喜恭喜！我也在学英语，一起加油！',
    created_at: '2024-01-09',
  },
];
