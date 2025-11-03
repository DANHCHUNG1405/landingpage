/**
 * Utility function để xử lý đường dẫn ảnh
 * Nếu src không bắt đầu bằng http thì sẽ thêm VITE_API_BASE_URL
 */
export function getImageUrl(src: string | undefined): string {
  if (!src) {
    return '/api/placeholder/400/300'; // Default placeholder
  }

  // Nếu đã là URL đầy đủ (http/https) thì return nguyên
  if (src.startsWith('http://') || src.startsWith('https://')) {
    return src;
  }

  // Nếu là đường dẫn tương đối, thêm base URL
  const baseUrl = import.meta.env.VITE_API_BASE_URL || '';
  
  // Đảm bảo không có double slash
  const cleanSrc = src.startsWith('/') ? src : `/${src}`;
  const cleanBaseUrl = baseUrl.endsWith('/') ? baseUrl.slice(0, -1) : baseUrl;
  
  return `${cleanBaseUrl}${cleanSrc}`;
}

/**
 * Utility function để xử lý video URL
 */
export function getVideoUrl(src: string | undefined): string {
  if (!src) {
    return '';
  }

  // Nếu đã là URL đầy đủ (http/https) thì return nguyên
  if (src.startsWith('http://') || src.startsWith('https://')) {
    return src;
  }

  // Nếu là đường dẫn tương đối, thêm base URL
  const baseUrl = import.meta.env.VITE_API_BASE_URL || '';
  
  // Đảm bảo không có double slash
  const cleanSrc = src.startsWith('/') ? src : `/${src}`;
  const cleanBaseUrl = baseUrl.endsWith('/') ? baseUrl.slice(0, -1) : baseUrl;
  
  return `${cleanBaseUrl}${cleanSrc}`;
}