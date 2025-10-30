export type SessionType = 
  | 'video'              // Video lesson
  | 'text'               // Text content
  | 'quiz'               // Quiz/Test
  | 'assignment'         // Assignment
  | 'course_info'        // Thông tin khóa học
  | 'course_intro'       // Giới thiệu khóa học  
  | 'contact'            // Liên hệ
  | 'instructor'         // Giảng viên
  | 'testimonials'       // Đánh giá học viên
  | 'pricing'            // Bảng giá
  | 'faq'                // Câu hỏi thường gặp
  | 'gallery'            // Thư viện ảnh
  | 'custom';            // Tùy chỉnh

// Base session interface
export interface BaseSession {
  id?: string;
  title: string;
  description?: string;
  order: number;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

// Video session content
export interface VideoSessionContent {
  type: 'video';
  videoUrl: string;
  videoDuration: number; // in seconds
  videoThumbnail?: string;
  videoProvider: 'youtube' | 'vimeo' | 'direct' | 'wistia';
  autoPlay?: boolean;
  showControls?: boolean;
  allowDownload?: boolean;
  watermark?: string;
  subtitles?: Array<{
    language: string;
    url: string;
    label: string;
  }>;
  resources?: Array<{
    title: string;
    url: string;
    type: 'pdf' | 'doc' | 'ppt' | 'zip' | 'other';
  }>;
}

// Text/Article session content
export interface TextSessionContent {
  type: 'text';
  content: string; // Rich HTML content
  readingTime?: number; // in minutes
  allowComments?: boolean;
  downloadable?: boolean;
  resources?: Array<{
    title: string;
    url: string;
    type: 'pdf' | 'doc' | 'ppt' | 'zip' | 'other';
  }>;
}

// Quiz session content
export interface QuizSessionContent {
  type: 'quiz';
  instructions?: string;
  timeLimit?: number; // in minutes
  passingScore: number; // percentage
  maxAttempts?: number;
  showResultsImmediately: boolean;
  shuffleQuestions?: boolean;
  shuffleAnswers?: boolean;
  questions: Array<{
    id: string;
    type: 'multiple_choice' | 'single_choice' | 'true_false' | 'fill_blank' | 'essay';
    question: string;
    explanation?: string;
    points: number;
    options?: Array<{
      id: string;
      text: string;
      isCorrect?: boolean;
    }>;
    correctAnswer?: string | string[];
  }>;
}

// Assignment session content
export interface AssignmentSessionContent {
  type: 'assignment';
  instructions: string;
  dueDate?: string;
  maxScore: number;
  submissionType: 'text' | 'file' | 'url' | 'both';
  allowedFileTypes?: string[];
  maxFileSize?: number; // in MB
  rubric?: Array<{
    criteria: string;
    maxPoints: number;
    description: string;
  }>;
  resources?: Array<{
    title: string;
    url: string;
    type: 'pdf' | 'doc' | 'ppt' | 'zip' | 'other';
  }>;
}

// Landing page content types
export interface CourseInfoContent {
  type: 'course_info';
  title: string;
  subtitle?: string;
  description: string;
  features: string[];
  duration?: string;
  level?: 'beginner' | 'intermediate' | 'advanced';
  certificate?: boolean;
  language?: string;
  requirements?: string[];
}

export interface CourseIntroContent {
  type: 'course_intro';
  videoUrl?: string;
  introText: string;
  highlights: string[];
  whatYouWillLearn: string[];
}

export interface InstructorContent {
  type: 'instructor';
  name: string;
  title: string;
  bio: string;
  avatar?: string;
  experience?: string;
  credentials?: string[];
  socialLinks?: Array<{
    platform: string;
    url: string;
  }>;
}

export interface TestimonialsContent {
  type: 'testimonials';
  testimonials: Array<{
    id: string;
    name: string;
    avatar?: string;
    rating: number;
    comment: string;
    position?: string;
    company?: string;
    date?: string;
  }>;
}

export interface PricingContent {
  type: 'pricing';
  plans: Array<{
    id: string;
    name: string;
    price: number;
    currency: string;
    duration?: string;
    features: string[];
    isPopular?: boolean;
    discount?: {
      percentage: number;
      validUntil?: string;
    };
  }>;
}

export interface FAQContent {
  type: 'faq';
  faqs: Array<{
    id: string;
    question: string;
    answer: string;
    category?: string;
  }>;
}

export interface ContactContent {
  type: 'contact';
  email?: string;
  phone?: string;
  address?: string;
  socialLinks?: Array<{
    platform: string;
    url: string;
  }>;
  contactForm?: {
    enabled: boolean;
    fields: string[];
  };
}

export interface GalleryContent {
  type: 'gallery';
  images: Array<{
    id: string;
    url: string;
    thumbnail?: string;
    caption?: string;
    alt?: string;
  }>;
  layout: 'grid' | 'masonry' | 'slider';
}

export interface CustomContent {
  type: 'custom';
  html: string;
  css?: string;
  js?: string;
}

// Union type for all session content types
export type SessionContent = 
  | VideoSessionContent
  | TextSessionContent 
  | QuizSessionContent
  | AssignmentSessionContent
  | CourseInfoContent
  | CourseIntroContent
  | InstructorContent
  | TestimonialsContent
  | PricingContent
  | FAQContent
  | ContactContent
  | GalleryContent
  | CustomContent;

// Main session interface
export interface OnlineCourseSession extends BaseSession {
  content: SessionContent;
}

// Landing page template
export interface LandingTemplate {
  id: string;
  name: string;
  description: string;
  preview?: string;
  config: Record<string, any>;
}

// Landing page theme
export interface LandingTheme {
  id: number;
  name: string;
  code: string;
  colors?: {
    primary?: string;
    secondary?: string;
    background?: string;
    text?: string;
  };
  fonts?: {
    heading?: string;
    body?: string;
  };
  spacing?: {
    base?: number;
    scale?: number;
  };
  createdAt?: string;
  updatedAt?: string;
}

// Main course interface
export interface OnlineCourseItem {
  id?: string;
  title: string;
  slug: string;
  description?: string;
  thumbnail?: string;
  status: 'draft' | 'published' | 'archived';
  landingTemplate: string;
  publishedUrl?: string; // Legacy field
  publishUrl?: string;   // New field from backend
  
  // Frontend uses 'sessions', but backend may use 'sections'
  sessions?: OnlineCourseSession[];
  sections?: OnlineCourseSession[]; // Backend field
  
  // Settings can be nested or flattened
  settings?: {
    seoTitle?: string;
    seoDescription?: string;
    seoKeywords?: string;
    customCss?: string;
    customJs?: string;
    ogImage?: string;
    theme?: string; // Theme color or name
    favicon?: string; // Favicon URL
  };
  
  // Backend flattened fields (at root level)
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string;
  ogImageUrl?: string;
  faviconUrl?: string;
  primaryColor?: string;
  fontFamily?: string;
  customCss?: string;
  customJs?: string;
  
  createdAt?: string;
  updatedAt?: string;
  createdBy?: string;
  ownerId?: string;
  templateId?: string | null;
  themeId?: string | null;
}

// Pagination and response interfaces
export interface OnlineCourseFilters {
  title?: string;
  status?: 'draft' | 'published' | 'archived';
  landingTemplate?: string;
}

export interface OnlineCoursePagination {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface OnlineCourseResponse {
  data: OnlineCourseItem[];
  pagination: OnlineCoursePagination;
}

// Request interfaces
export interface CreateOnlineCourseRequest extends Omit<OnlineCourseItem, 'id' | 'createdAt' | 'updatedAt' | 'createdBy'> {}
export interface UpdateOnlineCourseRequest extends Partial<CreateOnlineCourseRequest> {}