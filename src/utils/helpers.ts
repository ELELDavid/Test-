export function cn(...classes: (string | boolean | undefined)[]): string {
  return classes.filter(Boolean).join(' ');
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function formatTimeAgo(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);
  
  if (minutes < 1) return '刚刚';
  if (minutes < 60) return `${minutes}分钟前`;
  if (hours < 24) return `${hours}小时前`;
  if (days < 7) return `${days}天前`;
  return formatDate(dateString);
}

export function getLevelName(level: string): string {
  const levelMap: Record<string, string> = {
    beginner: '入门',
    intermediate: '中级',
    advanced: '高级',
  };
  return levelMap[level] || level;
}

export function getLanguageName(language: string): string {
  const langMap: Record<string, string> = {
    english: '英语',
    japanese: '日语',
    korean: '韩语',
  };
  return langMap[language] || language;
}

export function getModuleTypeName(type: string): string {
  const typeMap: Record<string, string> = {
    vocabulary: '单词记忆',
    grammar: '语法练习',
    speaking: '口语跟读',
    listening: '听力训练',
  };
  return typeMap[type] || type;
}

export function getModuleTypeIcon(type: string): string {
  const iconMap: Record<string, string> = {
    vocabulary: '📚',
    grammar: '📖',
    speaking: '🎤',
    listening: '👂',
  };
  return iconMap[type] || '📝';
}

export function calculateAccuracy(correct: number, total: number): number {
  if (total === 0) return 0;
  return Math.round((correct / total) * 100);
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 9);
}
