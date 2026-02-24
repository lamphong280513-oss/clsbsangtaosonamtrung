import React, { useState, useEffect } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  BookOpen,
  Palette,
  Scale,
  Settings,
  Menu,
  X,
  User,
  ShieldCheck,
  MessageSquare
} from 'lucide-react';
import { useAppStore } from '../lib/store';
import Swal from 'sweetalert2';

export default function Layout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { settings, updateSettings } = useAppStore();
  const location = useLocation();

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  useEffect(() => {
    if (!settings.apiKey) {
      handleApiKeySettings(true);
    }
  }, []);

  const handleApiKeySettings = async (isMandatory = false) => {
    const { value: result } = await Swal.fire({
      title: 'Thiết lập AI Studio',
      html: `
        <div class="text-left space-y-4">
          <div class="space-y-2">
            <label class="text-sm font-medium text-gray-700">Chọn Model AI</label>
            <div class="grid grid-cols-1 gap-2 mt-1">
              ${['gemini-3-flash-preview', 'gemini-3-pro-preview', 'gemini-2.5-flash'].map(m => `
                <div class="flex items-center gap-2 p-3 border rounded-xl cursor-pointer hover:bg-blue-50 transition-colors ${settings.selectedModel === m ? 'border-blue-500 bg-blue-50' : 'border-gray-200'}" 
                     onclick="document.getElementById('model-${m}').click()">
                  <input type="radio" name="swal-model" id="model-${m}" value="${m}" ${settings.selectedModel === m ? 'checked' : ''} class="hidden">
                  <div class="flex-1">
                    <p class="text-sm font-bold uppercase">${m.replace('gemini-', '')}</p>
                    <p class="text-xs text-gray-500">${m.includes('flash') ? 'Tốc độ nhanh, nhẹ' : 'Thông minh, chính xác'}</p>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
          <div class="space-y-2 pt-4">
            <label class="text-sm font-medium text-gray-700 font-bold">Gemini API Key</label>
            <input id="swal-input-api" class="swal2-input !mt-1 !ml-0 !mr-0 !w-full" type="password" placeholder="Dán API key vào đây..." value="${settings.apiKey}">
            <p class="text-xs text-red-500 font-medium">Lấy API key để sử dụng app</p>
          </div>
        </div>
      `,
      focusConfirm: false,
      showCancelButton: !isMandatory,
      allowOutsideClick: !isMandatory,
      confirmButtonText: 'Lưu cài đặt',
      cancelButtonText: 'Hủy',
      footer: '<a href="https://aistudio.google.com/app/apikey" target="_blank" class="text-blue-500 hover:underline">Hướng dẫn lấy API Key tại đây</a>',
      preConfirm: () => {
        const apiKey = (document.getElementById('swal-input-api') as HTMLInputElement).value;
        const selectedModel = (document.querySelector('input[name="swal-model"]:checked') as HTMLInputElement).value;
        if (!apiKey) {
          Swal.showValidationMessage('Vui lòng nhập API Key');
          return false;
        }
        return { apiKey, selectedModel };
      }
    });

    if (result) {
      updateSettings(result);
      Swal.fire({
        icon: 'success',
        title: 'Đã lưu!',
        text: 'Cấu hình AI đã được cập nhật thành công.',
        timer: 2000,
        showConfirmButton: false
      });
    }
  };

  const navItems = [
    { path: '/', icon: LayoutDashboard, label: 'Tổng quan' },
    { path: '/courses', icon: BookOpen, label: 'Khóa học' },
    { path: '/creative-studio', icon: Palette, label: 'Sáng tạo Studio' },
    { path: '/ethics', icon: Scale, label: 'Đạo đức số' },
    { path: '/community', icon: MessageSquare, label: 'Cộng đồng' },
  ];

  return (
    <div className="flex h-screen bg-gray-50 font-sans text-slate-800">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white shadow-xl transform transition-transform duration-300 ease-in-out
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="h-full flex flex-col">
          <div className="p-6 border-b border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg gradient-bg flex items-center justify-center text-white font-bold">
                CLB
              </div>
              <span className="font-bold text-lg gradient-text">Sáng tạo Số</span>
            </div>
            <button onClick={toggleSidebar} className="lg:hidden text-gray-500">
              <X size={24} />
            </button>
          </div>

          <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setIsSidebarOpen(false)}
                className={({ isActive }) => `
                  flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200
                  ${isActive
                    ? 'bg-blue-50 text-blue-600 font-medium shadow-sm'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}
                `}
              >
                <item.icon size={20} />
                <span>{item.label}</span>
              </NavLink>
            ))}
          </nav>

          <div className="p-4 border-t border-gray-100">
            <button
              onClick={() => handleApiKeySettings()}
              className="flex items-center gap-3 px-4 py-3 w-full text-left text-gray-600 hover:bg-gray-50 rounded-xl transition-colors group"
            >
              <Settings size={20} />
              <div className="flex flex-col">
                <span>Cài đặt AI</span>
                <span className="text-[10px] text-red-500 font-bold uppercase leading-tight">Lấy API key để sử dụng app</span>
              </div>
            </button>

            <div className="mt-4 p-3 bg-blue-50 rounded-xl flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                <User size={20} />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">Học viên</p>
                <p className="text-xs text-gray-500">Level 1</p>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between lg:hidden">
          <button onClick={toggleSidebar} className="text-gray-600">
            <Menu size={24} />
          </button>
          <span className="font-bold text-gray-900">
            {navItems.find(i => i.path === location.pathname)?.label || 'CLB Sáng tạo Số'}
          </span>
          <div className="w-6" /> {/* Spacer */}
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-4 lg:p-8">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </div>
      </main>
    </div>
  );
}
