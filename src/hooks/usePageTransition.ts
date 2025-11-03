import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Hook để hiển thị loading khi chuyển trang
export function usePageTransition() {
  const location = useLocation();

  useEffect(() => {
    // Scroll to top when route changes
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Optional: Add page transition class
    document.body.classList.add('page-transitioning');
    
    const timer = setTimeout(() => {
      document.body.classList.remove('page-transitioning');
    }, 150);
    
    return () => clearTimeout(timer);
  }, [location.pathname]);
}

// Hook để quản lý document title
export function useDocumentTitle(title: string) {
  useEffect(() => {
    const originalTitle = document.title;
    document.title = title;
    
    return () => {
      document.title = originalTitle;
    };
  }, [title]);
}