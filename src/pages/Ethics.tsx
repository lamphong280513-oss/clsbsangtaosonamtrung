import React, { useState } from 'react';
import { ShieldCheck, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';
import Swal from 'sweetalert2';

const SCENARIOS = [
  {
    id: 1,
    title: 'Chia sẻ tài liệu học tập',
    description: 'Bạn tìm thấy một cuốn sách điện tử (e-book) rất hay trên mạng nhưng nó có bản quyền. Bạn muốn chia sẻ cho cả lớp cùng đọc.',
    options: [
      {
        id: 'a',
        text: 'Gửi file PDF trực tiếp vào nhóm chat của lớp.',
        isCorrect: false,
        feedback: 'Sai rồi! Việc phát tán file có bản quyền mà không được phép là vi phạm pháp luật và gây thiệt hại cho tác giả.'
      },
      {
        id: 'b',
        text: 'Gửi đường link mua sách hoặc thư viện nơi có thể mượn sách hợp pháp.',
        isCorrect: true,
        feedback: 'Chính xác! Đây là cách tôn trọng bản quyền và ủng hộ tác giả.'
      },
      {
        id: 'c',
        text: 'In ra và photo cho mỗi bạn một bản.',
        isCorrect: false,
        feedback: 'Sai rồi! Sao chép trái phép số lượng lớn là hành vi vi phạm nghiêm trọng.'
      }
    ]
  },
  {
    id: 2,
    title: 'Sử dụng ảnh trên mạng',
    description: 'Bạn cần hình ảnh cho bài thuyết trình về môi trường. Bạn tìm thấy một bức ảnh đẹp trên Google Images.',
    options: [
      {
        id: 'a',
        text: 'Tải về và sử dụng ngay, không cần ghi nguồn vì nó ở trên Google.',
        isCorrect: false,
        feedback: 'Sai! Google chỉ là công cụ tìm kiếm, không phải chủ sở hữu ảnh. Bạn cần kiểm tra giấy phép sử dụng.'
      },
      {
        id: 'b',
        text: 'Tìm ảnh có giấy phép Creative Commons (CC0) hoặc xin phép tác giả và ghi nguồn đầy đủ.',
        isCorrect: true,
        feedback: 'Tuyệt vời! Luôn kiểm tra quyền sử dụng và ghi nguồn là thói quen tốt của công dân số.'
      }
    ]
  },
  {
    id: 3,
    title: 'Ứng xử trên mạng xã hội',
    description: 'Một bạn trong lớp đăng một bức ảnh trông hơi buồn cười. Các bạn khác vào bình luận trêu chọc.',
    options: [
      {
        id: 'a',
        text: 'Tham gia bình luận cho vui, chỉ là đùa thôi mà.',
        isCorrect: false,
        feedback: 'Không nên! Đây có thể coi là bắt nạt trực tuyến (cyberbullying) và gây tổn thương cho người khác.'
      },
      {
        id: 'b',
        text: 'Nhắn tin riêng hỏi thăm bạn đó và không tham gia bình luận tiêu cực.',
        isCorrect: true,
        feedback: 'Hành động rất nhân văn! Sự cảm thông và tôn trọng là chìa khóa của văn hóa mạng lành mạnh.'
      }
    ]
  }
];

export default function Ethics() {
  const [activeScenario, setActiveScenario] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const handleSelect = (optionId: string) => {
    if (isAnswered) return;
    setSelectedOption(optionId);
  };

  const handleSubmit = () => {
    if (!selectedOption) return;
    
    const scenario = SCENARIOS[activeScenario];
    const option = scenario.options.find(o => o.id === selectedOption);
    
    setIsAnswered(true);

    if (option?.isCorrect) {
      Swal.fire({
        title: 'Chính xác!',
        text: option.feedback,
        icon: 'success',
        confirmButtonText: 'Tiếp tục'
      }).then(() => {
        if (activeScenario < SCENARIOS.length - 1) {
          setActiveScenario(prev => prev + 1);
          setSelectedOption(null);
          setIsAnswered(false);
        } else {
          Swal.fire('Hoàn thành!', 'Bạn đã hoàn thành tất cả tình huống đạo đức số.', 'success');
        }
      });
    } else {
      Swal.fire({
        title: 'Chưa đúng...',
        text: option?.feedback,
        icon: 'error',
        confirmButtonText: 'Thử lại'
      }).then(() => {
        setIsAnswered(false);
        setSelectedOption(null);
      });
    }
  };

  const scenario = SCENARIOS[activeScenario];

  return (
    <div className="max-w-3xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Rèn luyện Đạo đức Số</h1>
        <p className="text-gray-500">
          Hãy chọn cách xử lý đúng đắn nhất trong các tình huống thực tế dưới đây.
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
        {/* Progress Bar */}
        <div className="h-2 bg-gray-100 w-full">
          <div 
            className="h-full bg-gradient-to-r from-blue-500 to-green-500 transition-all duration-500"
            style={{ width: `${((activeScenario + 1) / SCENARIOS.length) * 100}%` }}
          />
        </div>

        <div className="p-8 md:p-12">
          <div className="flex items-center gap-3 mb-6">
            <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-bold">
              Tình huống {activeScenario + 1}/{SCENARIOS.length}
            </span>
            <h2 className="text-xl font-bold text-gray-900">{scenario.title}</h2>
          </div>

          <p className="text-lg text-gray-700 mb-8 leading-relaxed">
            {scenario.description}
          </p>

          <div className="space-y-4">
            {scenario.options.map((option) => (
              <div
                key={option.id}
                onClick={() => handleSelect(option.id)}
                className={`
                  p-4 rounded-xl border-2 cursor-pointer transition-all flex items-center gap-4
                  ${selectedOption === option.id 
                    ? 'border-blue-500 bg-blue-50 shadow-md' 
                    : 'border-gray-100 hover:border-blue-200 hover:bg-gray-50'}
                `}
              >
                <div className={`
                  w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0
                  ${selectedOption === option.id ? 'border-blue-500 bg-blue-500' : 'border-gray-300'}
                `}>
                  {selectedOption === option.id && <div className="w-2 h-2 bg-white rounded-full" />}
                </div>
                <span className="font-medium text-gray-700">{option.text}</span>
              </div>
            ))}
          </div>

          <div className="mt-8 flex justify-end">
            <button
              onClick={handleSubmit}
              disabled={!selectedOption}
              className={`
                px-8 py-3 rounded-xl font-bold text-white shadow-lg transition-all
                ${selectedOption 
                  ? 'bg-gradient-to-r from-blue-600 to-blue-700 hover:shadow-blue-200 hover:-translate-y-1' 
                  : 'bg-gray-300 cursor-not-allowed'}
              `}
            >
              Kiểm tra đáp án
            </button>
          </div>
        </div>
      </div>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
          <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
            <ShieldCheck size={24} />
          </div>
          <h3 className="font-bold text-gray-900">An toàn</h3>
          <p className="text-sm text-gray-500 mt-2">Bảo vệ thông tin cá nhân và tránh rủi ro mạng.</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
          <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-4">
            <CheckCircle size={24} />
          </div>
          <h3 className="font-bold text-gray-900">Trách nhiệm</h3>
          <p className="text-sm text-gray-500 mt-2">Chịu trách nhiệm về hành vi và lời nói trực tuyến.</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
          <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center mb-4">
            <AlertTriangle size={24} />
          </div>
          <h3 className="font-bold text-gray-900">Tôn trọng</h3>
          <p className="text-sm text-gray-500 mt-2">Tôn trọng bản quyền và sự khác biệt của người khác.</p>
        </div>
      </div>
    </div>
  );
}
