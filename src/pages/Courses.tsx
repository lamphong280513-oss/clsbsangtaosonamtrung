import React, { useState } from 'react';
import { useAppStore, Subject, Lesson } from '../lib/store';
import { BookOpen, PlayCircle, CheckCircle, Lock } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import Swal from 'sweetalert2';

export default function Courses() {
  const { subjects, progress, completeLesson } = useAppStore();
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);

  const handleStartLesson = (lesson: Lesson) => {
    setSelectedLesson(lesson);
  };

  const handleCompleteLesson = () => {
    if (selectedLesson) {
      completeLesson(selectedLesson.id);
      Swal.fire({
        title: 'Chúc mừng!',
        text: 'Bạn đã hoàn thành bài học này.',
        icon: 'success',
        confirmButtonText: 'Tiếp tục'
      });
      setSelectedLesson(null); // Go back to subject view or next lesson
    }
  };

  if (selectedLesson) {
    return (
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-8">
          <button 
            onClick={() => setSelectedLesson(null)}
            className="mb-6 text-sm text-gray-500 hover:text-gray-900 flex items-center gap-2"
          >
            &larr; Quay lại khóa học
          </button>
          
          <h1 className="text-3xl font-bold text-gray-900 mb-8">{selectedLesson.title}</h1>
          
          <div className="prose prose-blue max-w-none mb-12">
            <ReactMarkdown>{selectedLesson.content}</ReactMarkdown>
          </div>

          {selectedLesson.quiz && (
            <div className="bg-blue-50 p-6 rounded-xl border border-blue-100 mb-8">
              <h3 className="text-lg font-bold text-blue-900 mb-4">Bài kiểm tra nhanh</h3>
              {selectedLesson.quiz.questions.map((q, idx) => (
                <div key={q.id} className="mb-6 last:mb-0">
                  <p className="font-medium text-gray-900 mb-3">{idx + 1}. {q.content}</p>
                  <div className="space-y-2">
                    {q.options.map((opt, optIdx) => (
                      <label key={optIdx} className="flex items-center gap-3 p-3 bg-white rounded-lg border border-gray-200 cursor-pointer hover:border-blue-300 transition-colors">
                        <input type="radio" name={`q-${q.id}`} className="text-blue-600 focus:ring-blue-500" />
                        <span className="text-gray-700">{opt}</span>
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="flex justify-end">
            <button
              onClick={handleCompleteLesson}
              className="px-6 py-3 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200"
            >
              Hoàn thành bài học
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (selectedSubject) {
    return (
      <div>
        <button 
          onClick={() => setSelectedSubject(null)}
          className="mb-6 text-sm text-gray-500 hover:text-gray-900 flex items-center gap-2"
        >
          &larr; Quay lại danh sách
        </button>

        <div className="flex items-center gap-6 mb-8">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-200">
            <BookOpen size={32} />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{selectedSubject.name}</h1>
            <p className="text-gray-500 mt-2">{selectedSubject.description}</p>
          </div>
        </div>

        <div className="grid gap-4">
          {selectedSubject.lessons.map((lesson, idx) => {
            const isCompleted = progress.completedLessons.includes(lesson.id);
            const isLocked = idx > 0 && !progress.completedLessons.includes(selectedSubject.lessons[idx - 1].id);

            return (
              <div 
                key={lesson.id}
                onClick={() => !isLocked && handleStartLesson(lesson)}
                className={`
                  flex items-center justify-between p-6 rounded-xl border transition-all
                  ${isLocked 
                    ? 'bg-gray-50 border-gray-100 opacity-75 cursor-not-allowed' 
                    : 'bg-white border-gray-100 hover:border-blue-200 hover:shadow-md cursor-pointer'}
                `}
              >
                <div className="flex items-center gap-4">
                  <div className={`
                    w-10 h-10 rounded-full flex items-center justify-center shrink-0
                    ${isCompleted ? 'bg-green-100 text-green-600' : isLocked ? 'bg-gray-200 text-gray-500' : 'bg-blue-100 text-blue-600'}
                  `}>
                    {isCompleted ? <CheckCircle size={20} /> : isLocked ? <Lock size={20} /> : <PlayCircle size={20} />}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">{lesson.title}</h3>
                    <p className="text-sm text-gray-500">Bài {idx + 1}</p>
                  </div>
                </div>
                
                {!isLocked && (
                  <button className="px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
                    {isCompleted ? 'Học lại' : 'Bắt đầu'}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {subjects.map((subject) => (
        <div 
          key={subject.id}
          onClick={() => setSelectedSubject(subject)}
          className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 card-hover cursor-pointer group"
        >
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white mb-6 shadow-lg shadow-blue-200 group-hover:scale-110 transition-transform">
            <BookOpen size={28} />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
            {subject.name}
          </h3>
          <p className="text-gray-500 mb-6 line-clamp-2">
            {subject.description}
          </p>
          <div className="flex items-center justify-between pt-6 border-t border-gray-100">
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <BookOpen size={16} />
              <span>{subject.lessons.length} bài học</span>
            </div>
            <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 group-hover:bg-blue-600 group-hover:text-white transition-all">
              &rarr;
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
