import { ReactNode } from 'react';

interface LayoutProps {
  children: ReactNode;
  showBackButton?: boolean;
  onBack?: () => void;
  title?: string;
}

export default function Layout({ children, showBackButton = false, onBack, title }: LayoutProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {showBackButton && (
        <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
          <div className="max-w-6xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <button
                onClick={onBack}
                className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors font-medium"
              >
                ← Quay lại danh sách
              </button>
              
              {title && (
                <nav className="flex items-center gap-2 text-sm text-gray-500">
                  <button
                    onClick={onBack}
                    className="hover:text-gray-700 transition-colors"
                  >
                    Trang chủ
                  </button>
                  <span>/</span>
                  <span className="text-gray-800 font-medium truncate max-w-xs">
                    {title}
                  </span>
                </nav>
              )}
            </div>
          </div>
        </div>
      )}
      
      <main>
        {children}
      </main>
    </div>
  );
}