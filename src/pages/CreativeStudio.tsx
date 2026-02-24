import React, { useState } from 'react';
import { useAppStore } from '../lib/store';
import { callGeminiAI } from '../lib/gemini';
import { Wand2, ShieldAlert, Copy, Check, AlertTriangle, Loader2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import Swal from 'sweetalert2';

export default function CreativeStudio() {
  const { settings } = useAppStore();
  const [activeTab, setActiveTab] = useState<'generate' | 'check'>('generate');
  const [prompt, setPrompt] = useState('');
  const [result, setResult] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    // Use environment variable as fallback if settings.apiKey is empty
    const apiKey = settings.apiKey || process.env.GEMINI_API_KEY || '';

    if (!apiKey) {
      Swal.fire('Thiếu API Key', 'Vui lòng nhập Gemini API Key trong phần Cài đặt.', 'warning');
      return;
    }

    setIsLoading(true);
    setHasError(false);
    try {
      const systemPrompt = activeTab === 'generate'
        ? "Bạn là một trợ lý sáng tạo nội dung cho học sinh. Hãy giúp tạo ra nội dung giáo dục, thú vị và phù hợp lứa tuổi. Luôn nhắc nhở về việc ghi nguồn nếu lấy ý tưởng từ đâu đó."
        : "Bạn là một chuyên gia về bản quyền và đạo đức số. Hãy phân tích nội dung sau đây và chỉ ra các rủi ro về bản quyền, đạo văn, hoặc thông tin sai lệch. Đưa ra lời khuyên để sửa chữa.";

      const fullPrompt = `${systemPrompt}\n\nNội dung yêu cầu: ${prompt}`;
      const response = await callGeminiAI(fullPrompt, apiKey);

      if (response) {
        setResult(response);
      } else {
        Swal.fire('Lỗi', 'Không thể kết nối với AI. Vui lòng thử lại.', 'error');
      }
    } catch (error: any) {
      console.error(error);
      setHasError(true);
      setResult(''); // Clear result on error
      Swal.fire({
        icon: 'error',
        title: 'Lỗi API',
        html: `<p class="text-red-600 font-mono text-sm">${error.message || 'Đã có lỗi xảy ra.'}</p>`,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-[calc(100vh-8rem)]">
      {/* Input Panel */}
      <div className="lg:col-span-1 flex flex-col gap-6">
        <div className="bg-white p-1 rounded-xl border border-gray-200 flex">
          <button
            onClick={() => setActiveTab('generate')}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-2
              ${activeTab === 'generate' ? 'bg-blue-50 text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-900'}
            `}
          >
            <Wand2 size={16} />
            Sáng tạo AI
          </button>
          <button
            onClick={() => setActiveTab('check')}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-2
              ${activeTab === 'check' ? 'bg-orange-50 text-orange-600 shadow-sm' : 'text-gray-500 hover:text-gray-900'}
            `}
          >
            <ShieldAlert size={16} />
            Kiểm tra Bản quyền
          </button>
        </div>

        <div className="flex-1 bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col">
          <h3 className="text-lg font-bold text-gray-900 mb-4">
            {activeTab === 'generate' ? 'Nhập ý tưởng của bạn' : 'Dán nội dung cần kiểm tra'}
          </h3>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder={activeTab === 'generate'
              ? "Ví dụ: Viết một bài thơ về bảo vệ môi trường..."
              : "Dán đoạn văn bản bạn muốn kiểm tra bản quyền vào đây..."}
            className="flex-1 w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none transition-all"
          />
          <button
            onClick={handleGenerate}
            disabled={isLoading || !prompt.trim()}
            className={`mt-4 w-full py-3 px-6 rounded-xl font-bold text-white shadow-lg transition-all flex items-center justify-center gap-2
              ${isLoading
                ? 'bg-gray-400 cursor-not-allowed'
                : activeTab === 'generate'
                  ? 'bg-gradient-to-r from-blue-500 to-blue-600 hover:shadow-blue-200 hover:-translate-y-1'
                  : 'bg-gradient-to-r from-orange-500 to-orange-600 hover:shadow-orange-200 hover:-translate-y-1'}
            `}
          >
            {isLoading ? <Loader2 className="animate-spin" /> : activeTab === 'generate' ? <Wand2 size={20} /> : <ShieldAlert size={20} />}
            {isLoading ? 'Đang xử lý...' : activeTab === 'generate' ? 'Tạo nội dung' : 'Kiểm tra ngay'}
          </button>
        </div>
      </div>

      {/* Output Panel */}
      <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
          <h3 className="font-bold text-gray-700 flex items-center gap-2">
            Kết quả từ AI
            {result && <span className="text-xs font-normal px-2 py-0.5 bg-green-100 text-green-700 rounded-full">Hoàn tất</span>}
            {hasError && <span className="text-xs font-normal px-2 py-0.5 bg-red-100 text-red-700 rounded-full">Đã dừng do lỗi</span>}
          </h3>
          {result && (
            <button
              onClick={() => { navigator.clipboard.writeText(result); Swal.fire('Đã sao chép', '', 'success') }}
              className="text-gray-500 hover:text-blue-600 transition-colors p-2 rounded-lg hover:bg-blue-50"
            >
              <Copy size={18} />
            </button>
          )}
        </div>

        <div className="flex-1 p-8 overflow-y-auto">
          {result ? (
            <div className="prose prose-blue max-w-none">
              <ReactMarkdown>{result}</ReactMarkdown>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-gray-400">
              <div className="w-16 h-16 rounded-2xl bg-gray-100 flex items-center justify-center mb-4">
                <Wand2 size={32} className="opacity-50" />
              </div>
              <p>Kết quả sẽ hiển thị tại đây</p>
            </div>
          )}
        </div>

        {/* Ethics Warning Footer */}
        <div className="p-4 bg-yellow-50 border-t border-yellow-100 flex items-start gap-3">
          <AlertTriangle className="text-yellow-600 shrink-0 mt-0.5" size={18} />
          <div>
            <p className="text-sm font-medium text-yellow-800">Lưu ý về Đạo đức AI</p>
            <p className="text-xs text-yellow-700 mt-1">
              Nội dung do AI tạo ra có thể không chính xác. Hãy luôn kiểm chứng thông tin và ghi rõ nguồn "Hỗ trợ bởi AI" khi sử dụng.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
