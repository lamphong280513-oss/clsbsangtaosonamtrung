import React, { useState } from 'react';
import { MessageSquare, ThumbsUp, User, Share2 } from 'lucide-react';
import Swal from 'sweetalert2';

const MOCK_POSTS = [
  {
    id: 1,
    author: 'Nguyễn Văn A',
    avatar: 'https://ui-avatars.com/api/?name=Nguyen+Van+A&background=random',
    content: 'Mình vừa hoàn thành khóa học "Nhập môn AI", thực sự rất bổ ích! Mọi người nên thử nhé.',
    likes: 12,
    comments: 3,
    time: '2 giờ trước'
  },
  {
    id: 2,
    author: 'Trần Thị B',
    avatar: 'https://ui-avatars.com/api/?name=Tran+Thi+B&background=random',
    content: 'Có ai biết cách kiểm tra bản quyền ảnh nhanh không ạ? Mình đang làm bài tập nhóm.',
    likes: 5,
    comments: 8,
    time: '5 giờ trước'
  }
];

export default function Community() {
  const [posts, setPosts] = useState(MOCK_POSTS);
  const [newPost, setNewPost] = useState('');

  const handlePost = () => {
    if (!newPost.trim()) return;
    
    const post = {
      id: Date.now(),
      author: 'Học viên',
      avatar: 'https://ui-avatars.com/api/?name=Hoc+Vien&background=0D8ABC&color=fff',
      content: newPost,
      likes: 0,
      comments: 0,
      time: 'Vừa xong'
    };

    setPosts([post, ...posts]);
    setNewPost('');
    Swal.fire({
      title: 'Đăng bài thành công!',
      icon: 'success',
      timer: 1500,
      showConfirmButton: false
    });
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-8">
        <div className="flex gap-4">
          <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 shrink-0">
            <User size={20} />
          </div>
          <div className="flex-1">
            <textarea
              value={newPost}
              onChange={(e) => setNewPost(e.target.value)}
              placeholder="Chia sẻ suy nghĩ hoặc câu hỏi của bạn..."
              className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none h-24 transition-all"
            />
            <div className="flex justify-end mt-3">
              <button
                onClick={handlePost}
                disabled={!newPost.trim()}
                className={`
                  px-6 py-2 rounded-lg font-medium text-white transition-all
                  ${newPost.trim() 
                    ? 'bg-blue-600 hover:bg-blue-700 shadow-md hover:shadow-lg' 
                    : 'bg-gray-300 cursor-not-allowed'}
                `}
              >
                Đăng bài
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        {posts.map((post) => (
          <div key={post.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 card-hover">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <img src={post.avatar} alt={post.author} className="w-10 h-10 rounded-full" />
                <div>
                  <h4 className="font-bold text-gray-900">{post.author}</h4>
                  <p className="text-xs text-gray-500">{post.time}</p>
                </div>
              </div>
              <button className="text-gray-400 hover:text-gray-600">
                <Share2 size={18} />
              </button>
            </div>
            
            <p className="text-gray-700 mb-6 leading-relaxed">{post.content}</p>
            
            <div className="flex items-center gap-6 border-t border-gray-100 pt-4">
              <button className="flex items-center gap-2 text-gray-500 hover:text-blue-600 transition-colors group">
                <ThumbsUp size={18} className="group-hover:scale-110 transition-transform" />
                <span className="text-sm font-medium">{post.likes} Thích</span>
              </button>
              <button className="flex items-center gap-2 text-gray-500 hover:text-blue-600 transition-colors group">
                <MessageSquare size={18} className="group-hover:scale-110 transition-transform" />
                <span className="text-sm font-medium">{post.comments} Bình luận</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
