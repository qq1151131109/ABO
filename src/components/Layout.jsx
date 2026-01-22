import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Settings, LayoutGrid } from 'lucide-react';

const Layout = ({ children }) => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen flex flex-col">
            {/* Minimal Header - Right side only */}
            <header className="fixed top-0 left-0 right-0 z-50 px-4 py-3">
                <div className="max-w-5xl mx-auto flex items-center justify-end gap-3">
                    <button
                        className="flex items-center gap-2 h-9 px-4 rounded-full bg-white/90 backdrop-blur-sm border border-gray-200 text-gray-600 text-sm font-medium hover:bg-gray-50 transition-colors shadow-sm"
                        onClick={() => { }}
                    >
                        <LayoutGrid size={16} />
                        更多测试
                    </button>

                    <button
                        className="w-9 h-9 flex items-center justify-center rounded-full bg-white/90 backdrop-blur-sm border border-gray-200 text-gray-500 hover:bg-gray-50 transition-colors shadow-sm"
                        aria-label="管理"
                    >
                        <Settings size={18} />
                    </button>
                </div>
            </header>

            <main className="flex-1 pt-16">
                {children}
            </main>

            <footer className="py-6 text-center text-sm text-gray-400">
                <p>© 2025 ABO人格密码测试网站</p>
            </footer>
        </div>
    );
};

export default Layout;
