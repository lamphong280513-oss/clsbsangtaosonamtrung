import { useState, useEffect } from 'react';

export interface Subject {
  id: string;
  name: string;
  icon: string;
  description: string;
  lessons: Lesson[];
}

export interface Lesson {
  id: string;
  title: string;
  content: string; // Markdown
  quiz?: Quiz;
}

export interface Quiz {
  id: string;
  questions: Question[];
}

export interface Question {
  id: string;
  content: string;
  options: string[];
  correctAnswer: number; // index
  explanation: string;
}

export interface UserProgress {
  completedLessons: string[]; // lesson IDs
  quizScores: Record<string, number>; // quizId -> score
  totalTimeSpent: number; // minutes
  streakDays: number;
  lastActive: string; // ISO date
}

export interface AppSettings {
  apiKey: string;
  selectedModel: string;
  theme: 'light' | 'dark';
  soundEnabled: boolean;
}

const DEFAULT_SETTINGS: AppSettings = {
  apiKey: '',
  selectedModel: 'gemini-3-flash-preview',
  theme: 'light',
  soundEnabled: true,
};

const DEFAULT_PROGRESS: UserProgress = {
  completedLessons: [],
  quizScores: {},
  totalTimeSpent: 0,
  streakDays: 0,
  lastActive: new Date().toISOString(),
};

// Mock Data
export const MOCK_SUBJECTS: Subject[] = [
  {
    id: 'ai-basics',
    name: 'Nhập môn AI',
    icon: 'BrainCircuit',
    description: 'Khám phá thế giới trí tuệ nhân tạo và cách nó thay đổi cuộc sống.',
    lessons: [
      {
        id: 'lesson-1',
        title: 'AI là gì?',
        content: '# Trí tuệ nhân tạo (AI) là gì?\n\nAI là khả năng của máy tính hoặc robot do máy tính điều khiển để thực hiện các nhiệm vụ thường gắn liền với trí thông minh của con người.\n\n## Các loại AI phổ biến\n1. **AI Hẹp (Narrow AI):** Được thiết kế cho một nhiệm vụ cụ thể (ví dụ: Siri, Google Search).\n2. **AI Tổng quát (AGI):** Có khả năng tư duy như con người (vẫn đang phát triển).\n\n## Tại sao cần học AI?\n- Tăng hiệu suất làm việc\n- Giải quyết vấn đề phức tạp\n- Sáng tạo nội dung mới',
        quiz: {
          id: 'quiz-1',
          questions: [
            {
              id: 'q1',
              content: 'AI là viết tắt của từ gì?',
              options: ['Artificial Intelligence', 'Automated Interface', 'Advanced Internet', 'Apple Inc'],
              correctAnswer: 0,
              explanation: 'AI là viết tắt của Artificial Intelligence (Trí tuệ nhân tạo).'
            }
          ]
        }
      }
    ]
  },
  {
    id: 'copyright-ethics',
    name: 'Đạo đức số & Bản quyền',
    icon: 'Scale',
    description: 'Hiểu rõ về bản quyền, liêm chính học thuật và trách nhiệm trên không gian mạng.',
    lessons: [
      {
        id: 'lesson-copyright',
        title: 'Bản quyền là gì?',
        content: '# Bản quyền (Copyright)\n\nBản quyền là quyền pháp lý bảo vệ các tác phẩm gốc của tác giả.\n\n## Những gì được bảo vệ?\n- Văn học, âm nhạc, kịch\n- Phim ảnh, âm thanh\n- Phần mềm máy tính\n\n## Fair Use (Sử dụng hợp lý)\nCho phép sử dụng hạn chế tài liệu có bản quyền mà không cần xin phép chủ sở hữu, thường cho mục đích giáo dục, bình luận, tin tức.',
        quiz: {
          id: 'quiz-copyright',
          questions: [
            {
              id: 'q-cp-1',
              content: 'Hành động nào sau đây vi phạm bản quyền?',
              options: ['Trích dẫn nguồn rõ ràng', 'Tải ảnh trên mạng về và bán lại', 'Sử dụng ảnh miễn phí từ Unsplash', 'Chia sẻ link bài viết gốc'],
              correctAnswer: 1,
              explanation: 'Việc tải ảnh của người khác về và bán lại mà không có sự cho phép là vi phạm bản quyền nghiêm trọng.'
            }
          ]
        }
      }
    ]
  },
  {
    id: 'creative-tools',
    name: 'Công cụ Sáng tạo',
    icon: 'Palette',
    description: 'Hướng dẫn sử dụng các công cụ AI để tạo ảnh, video và âm thanh.',
    lessons: []
  }
];

export const useAppStore = () => {
  const [settings, setSettings] = useState<AppSettings>(() => {
    const stored = localStorage.getItem('app_settings');
    return stored ? JSON.parse(stored) : DEFAULT_SETTINGS;
  });

  const [progress, setProgress] = useState<UserProgress>(() => {
    const stored = localStorage.getItem('app_progress');
    return stored ? JSON.parse(stored) : DEFAULT_PROGRESS;
  });

  useEffect(() => {
    localStorage.setItem('app_settings', JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem('app_progress', JSON.stringify(progress));
  }, [progress]);

  const updateSettings = (newSettings: Partial<AppSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  const completeLesson = (lessonId: string) => {
    if (!progress.completedLessons.includes(lessonId)) {
      setProgress(prev => ({
        ...prev,
        completedLessons: [...prev.completedLessons, lessonId]
      }));
    }
  };

  const saveQuizScore = (quizId: string, score: number) => {
    setProgress(prev => ({
      ...prev,
      quizScores: { ...prev.quizScores, [quizId]: score }
    }));
  };

  return {
    settings,
    progress,
    updateSettings,
    completeLesson,
    saveQuizScore,
    subjects: MOCK_SUBJECTS
  };
};
