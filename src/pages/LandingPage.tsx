import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getOnlineCourseById } from "../service/api";
import { getImageUrl, getVideoUrl } from "../utils/imageUtils";

export default function LandingPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [courseData, setCourseData] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      setError("ID không hợp lệ");
      return;
    }

    getOnlineCourseById(Number(id))
      .then((response) => {
        // Xử lý response từ API - có thể là object hoặc wrapped response
        const course = (response as any).success ? (response as any).data : response;
        setCourseData(course);
        
        // Update page title
        document.title = `${course.title || 'Landing Page'} - AI Landing Builder`;
        
        // Update meta description
        const metaDescription = document.querySelector('meta[name="description"]');
        if (metaDescription) {
          metaDescription.setAttribute('content', course.seoDescription || course.description || 'Landing page được tạo bởi AI');
        }
      })
      .catch((err) => setError(err.message));
  }, [id]);

  // Cleanup: Reset title when component unmounts
  useEffect(() => {
    return () => {
      document.title = 'AI Landing Page Builder';
    };
  }, []);

  const handleBack = () => {
    navigate('/');
  };

  if (error)
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 to-red-100 flex items-center justify-center">
        <div className="text-center p-8 bg-white rounded-2xl shadow-xl max-w-md">
          <div className="text-6xl mb-4">❌</div>
          <h2 className="text-2xl font-semibold text-red-600 mb-4">Có lỗi xảy ra</h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <div className="space-y-3">
            <button
              onClick={() => window.location.reload()}
              className="w-full bg-red-500 text-white px-6 py-3 rounded-lg hover:bg-red-600 transition-colors font-semibold"
            >
              🔄 Thử lại
            </button>
            <button
              onClick={handleBack}
              className="w-full bg-gray-200 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-300 transition-colors font-medium"
            >
              ← Quay lại danh sách
            </button>
          </div>
        </div>
      </div>
    );

  if (!courseData)
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center p-8 bg-white rounded-2xl shadow-xl">
          <div className="animate-spin w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium text-lg">Đang tải khóa học...</p>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Back Button & Breadcrumb */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={handleBack}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors font-medium"
            >
              ← Quay lại danh sách
            </button>
            
            {courseData && (
              <nav className="flex items-center gap-2 text-sm text-gray-500">
                <button
                  onClick={handleBack}
                  className="hover:text-gray-700 transition-colors"
                >
                  Trang chủ
                </button>
                <span>/</span>
                <span className="text-gray-800 font-medium">
                  {courseData.title}
                </span>
              </nav>
            )}
          </div>
        </div>
      </div>

      {/* Header Section */}
      <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 text-white">
        <div className="max-w-6xl mx-auto px-6 py-16 text-center">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
            {courseData.title || "Khóa học"}
          </h1>
          <p className="text-xl text-blue-100 mb-6 max-w-3xl mx-auto leading-relaxed">
            {courseData.description || "Mô tả khóa học"}
          </p>
          {courseData.seoTitle && (
            <div className="inline-block bg-white/10 backdrop-blur-sm rounded-full px-6 py-2 text-sm font-medium">
              ✨ {courseData.seoTitle}
            </div>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="relative">
        {courseData.sections?.map((section: any, index: number) => (
          <SectionRenderer 
            key={section.id} 
            section={section} 
            index={index}
            isEven={index % 2 === 0}
          />
        ))}
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 mt-16">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="text-gray-400">
            © 2025 {courseData.title}. Được tạo với ❤️ bởi AI Landing Page Builder.
          </p>
        </div>
      </footer>
    </div>
  );
}

/**
 * 🎨 Hiển thị từng section theo type với thiết kế tự nhiên
 */
function SectionRenderer({ section, index, isEven }: { section: any; index: number; isEven: boolean }) {
  const { type, title, description, props } = section;
  const content = props?.content || {};

  // Tạo layout cho từng loại section
  const getSectionLayout = () => {
    // Hero sections không cần container
    if (type === "course_intro" || type === "course_info") {
      return "";
    }
    // Các section khác có container
    return "max-w-7xl mx-auto px-6";
  };

  const getSectionBackground = () => {
    // Alternating backgrounds for natural flow
    if (type === "video" || type === "course_intro") return "bg-gradient-to-br from-slate-900 to-gray-900 text-white";
    if (type === "course_info") return "bg-gradient-to-br from-blue-50 to-indigo-100";
    if (type === "instructor") return "bg-white";
    if (type === "testimonials") return "bg-gradient-to-br from-gray-50 to-slate-100";
    if (type === "pricing") return "bg-gradient-to-br from-emerald-50 to-teal-100";
    if (type === "features") return "bg-white";
    if (type === "faq") return "bg-gradient-to-br from-purple-50 to-indigo-50";
    if (type === "contact") return "bg-gradient-to-br from-gray-900 to-slate-900 text-white";
    return isEven ? "bg-white" : "bg-gradient-to-br from-gray-50 to-slate-100";
  };

  const getSectionPadding = () => {
    if (type === "course_intro" || type === "contact") return "py-20";
    if (type === "video") return "py-16";
    return "py-16";
  };

  return (
    <section className={`${getSectionBackground()} ${getSectionPadding()} relative overflow-hidden`}>
      <div className={getSectionLayout()}>
        {renderSectionContent(type, content, title, description)}
      </div>
    </section>
  );
}

/**
 * Render nội dung cho từng loại section
 */
function renderSectionContent(type: string, content: any, title: string, description: string) {
  switch (type) {
    case "course_intro":
      return (
        <div className="text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">{title}</h2>
            <p className="text-xl text-gray-300 mb-12 leading-relaxed">{content.introText}</p>
            
            {content.videoUrl && (
              <div className="mb-16">
                <video
                  controls
                  className="rounded-2xl w-full max-w-4xl mx-auto shadow-2xl"
                  src={getVideoUrl(content.videoUrl)}
                  poster={getImageUrl("/api/placeholder/1200/675")}
                />
              </div>
            )}
            
            {content.whatYouWillLearn && (
              <div className="grid md:grid-cols-2 gap-8 text-left">
                <div>
                  <h3 className="text-2xl font-semibold mb-6 text-center">🎯 Bạn sẽ học được:</h3>
                  <div className="space-y-4">
                    {content.whatYouWillLearn.map((item: string, i: number) => (
                      <div key={i} className="flex items-start gap-3">
                        <span className="text-green-400 mt-1">✓</span>
                        <span className="text-gray-300">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex items-center justify-center">
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 text-center">
                    <div className="text-6xl mb-4">🚀</div>
                    <p className="text-lg text-gray-300">Sẵn sàng bắt đầu hành trình học tập?</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      );

    case "course_info":
      return (
        <div className="text-center py-16">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">{title}</h2>
            <p className="text-lg text-gray-600 mb-12">{description}</p>
            
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="text-4xl mb-4">📈</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Trình độ</h3>
                <p className="text-gray-600 capitalize">{content.level}</p>
              </div>
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="text-4xl mb-4">⏰</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Thời lượng</h3>
                <p className="text-gray-600">{content.duration}</p>
              </div>
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="text-4xl mb-4">✨</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Nổi bật</h3>
                <p className="text-gray-600">{content.subtitle}</p>
              </div>
            </div>
            
            {content.features && (
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <h3 className="text-2xl font-bold text-gray-800 mb-6">� Bạn sẽ nhận được:</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {content.features.map((feature: string, i: number) => (
                    <div key={i} className="flex items-center gap-3 text-left">
                      <span className="text-blue-500">✅</span>
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      );

    case "video":
      return (
        <div className="text-center">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">{title}</h2>
            <p className="text-xl text-gray-300 mb-8">{description}</p>
            
            <div className="relative">
              <video
                controls
                className="rounded-2xl w-full shadow-2xl"
                src={getVideoUrl(content.videoUrl)}
                poster={getImageUrl("/api/placeholder/1200/675")}
              />
              {content.videoDuration && (
                <div className="absolute bottom-4 right-4 bg-black/70 text-white px-3 py-1 rounded-lg text-sm">
                  ⏱️ {Math.floor(content.videoDuration / 60)}:{(content.videoDuration % 60).toString().padStart(2, '0')}
                </div>
              )}
            </div>
          </div>
        </div>
      );

    case "instructor":
      return (
        <div className="py-16">
          <div className="max-w-5xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">{title}</h2>
            <p className="text-lg text-gray-600 mb-12">{description}</p>
            
            <div className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-3xl p-12">
              <div className="flex flex-col lg:flex-row items-center gap-12">
                <div className="relative">
                  <img
                    src={getImageUrl(content.avatar)}
                    alt={content.name}
                    className="w-48 h-48 rounded-full object-cover shadow-xl border-8 border-white"
                  />
                  <div className="absolute -bottom-4 -right-4 bg-blue-500 text-white rounded-full p-4">
                    <span className="text-2xl">👨‍🏫</span>
                  </div>
                </div>
                
                <div className="flex-1 text-left">
                  <h3 className="text-4xl font-bold text-gray-800 mb-2">{content.name}</h3>
                  <div className="bg-blue-100 text-blue-800 px-6 py-2 rounded-full inline-block mb-6 font-medium">
                    {content.instructorTitle}
                  </div>
                  <p className="text-lg text-gray-700 leading-relaxed mb-6">{content.bio}</p>
                  <div className="flex items-center gap-3 text-blue-600">
                    <span className="text-2xl">💼</span>
                    <span className="font-semibold text-lg">Kinh nghiệm: {content.experience}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    case "testimonials":
      return (
        <div className="py-16">
          <div className="max-w-6xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">{title}</h2>
            <p className="text-lg text-gray-600 mb-16">{description}</p>
            
            <div className="grid md:grid-cols-2 gap-8">
              {content.testimonials?.map((testimonial: any, i: number) => (
                <div
                  key={i}
                  className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow"
                >
                  <div className="flex items-center gap-4 mb-6">
                    <img
                      src={getImageUrl(testimonial.avatar)}
                      alt={testimonial.name}
                      className="w-16 h-16 rounded-full object-cover border-4 border-gray-100"
                    />
                    <div className="text-left">
                      <h4 className="font-bold text-gray-800 text-lg">{testimonial.name}</h4>
                      <div className="flex items-center gap-1">
                        {Array.from({length: 5}).map((_, idx) => (
                          <span 
                            key={idx} 
                            className={`text-xl ${idx < testimonial.rating ? 'text-yellow-400' : 'text-gray-300'}`}
                          >
                            ⭐
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <blockquote className="text-gray-700 text-lg italic leading-relaxed">
                    "{testimonial.comment}"
                  </blockquote>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case "pricing":
      return (
        <div className="py-16">
          <div className="max-w-6xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">{title}</h2>
            <p className="text-lg text-gray-600 mb-16">{description}</p>
            
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {content.plans?.map((plan: any, i: number) => (
                <div
                  key={i}
                  className={`relative bg-white rounded-3xl p-8 shadow-xl border-2 transition-all hover:scale-105 ${
                    i === 1 ? "border-emerald-400 ring-4 ring-emerald-100" : "border-gray-200"
                  }`}
                >
                  {i === 1 && (
                    <div className="absolute -top-6 left-1/2 transform -translate-x-1/2">
                      <span className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-6 py-2 rounded-full text-sm font-bold">
                        ⭐ PHỔ BIẾN NHẤT
                      </span>
                    </div>
                  )}
                  
                  <div className="mb-8">
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">{plan.name}</h3>
                    <div className="text-5xl font-bold text-emerald-600 mb-4">
                      {plan.price.toLocaleString()}đ
                    </div>
                    <p className="text-gray-600">{plan.description}</p>
                  </div>
                  
                  <div className="space-y-4 mb-8">
                    {plan.features?.map((feature: string, fi: number) => (
                      <div key={fi} className="flex items-center gap-3">
                        <span className="text-emerald-500 text-xl">✅</span>
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <button className={`w-full py-4 px-6 rounded-2xl font-bold text-lg transition-all ${
                    i === 1
                      ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-white hover:from-emerald-600 hover:to-teal-600 shadow-lg"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}>
                    Chọn gói này
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    default:
      return <OtherSections type={type} content={content} title={title} description={description} />;
  }
}

/**
 * Component cho các section khác
 */
function OtherSections({ type, content, title, description }: { type: string; content: any; title: string; description: string }) {
  if (type === "text") {
    return (
      <div className="py-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">{title}</h2>
          <div className="prose prose-lg max-w-none">
            <div className="bg-white rounded-2xl p-8 shadow-lg border-l-4 border-blue-500">
              <p className="text-gray-800 leading-relaxed text-lg">{content.content}</p>
              {content.readingTime && (
                <div className="mt-6 flex items-center gap-2 text-blue-600 font-medium">
                  <span>📖</span>
                  <span>Thời gian đọc: ~{content.readingTime} phút</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === "quiz") {
    return (
      <div className="py-16">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-800 mb-4 text-center">{title}</h2>
          <p className="text-lg text-gray-600 mb-12 text-center">{description}</p>
          
          {content.instructions && (
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 mb-8">
              <h4 className="font-bold text-amber-800 mb-3 text-xl">📋 Hướng dẫn làm bài</h4>
              <p className="text-amber-700 text-lg">{content.instructions}</p>
            </div>
          )}
          
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-center">
              <div className="text-3xl mb-2">⏱️</div>
              <h4 className="font-bold text-green-800">Thời gian</h4>
              <p className="text-green-700 text-xl">{content.timeLimit} giây</p>
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 text-center">
              <div className="text-3xl mb-2">🎯</div>
              <h4 className="font-bold text-blue-800">Điểm đạt</h4>
              <p className="text-blue-700 text-xl">{content.passingScore}%</p>
            </div>
          </div>

          <div className="space-y-8">
            {content.questions?.map((q: any, qi: number) => (
              <div key={qi} className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
                <h4 className="font-bold text-xl mb-6 text-gray-800 flex items-center gap-3">
                  <span className="bg-indigo-500 text-white px-4 py-2 rounded-full text-sm">
                    Câu {qi + 1}
                  </span>
                  {q.question}
                </h4>
                <div className="grid gap-4">
                  {q.answers?.map((a: any, ai: number) => (
                    <div
                      key={ai}
                      className={`p-4 rounded-xl border-2 transition-all cursor-pointer ${
                        a.isCorrect
                          ? "bg-green-50 border-green-300 text-green-800"
                          : "bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100"
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                          a.isCorrect ? "bg-green-500 text-white" : "bg-gray-400 text-white"
                        }`}>
                          {String.fromCharCode(65 + ai)}
                        </span>
                        <span className="flex-1">{a.text}</span>
                        {a.isCorrect && <span className="text-green-500 text-xl">✓</span>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (type === "assignment") {
    return (
      <div className="py-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">{title}</h2>
          <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-3xl p-12 border border-orange-200">
            <div className="text-center mb-8">
              <div className="text-6xl mb-4">🎯</div>
              <h3 className="text-2xl font-bold text-orange-800 mb-4">Bài tập thực hành</h3>
              <p className="text-lg text-orange-700">{content.instructions}</p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white rounded-2xl p-6 text-center">
                <div className="text-3xl mb-3">📊</div>
                <h4 className="font-bold text-gray-800 mb-2">Điểm tối đa</h4>
                <p className="text-2xl font-bold text-orange-600">{content.maxScore} điểm</p>
              </div>
              <div className="bg-white rounded-2xl p-6 text-center">
                <div className="text-3xl mb-3">📎</div>
                <h4 className="font-bold text-gray-800 mb-2">Cách nộp bài</h4>
                <p className="text-lg text-gray-600 capitalize">{content.submissionType}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === "faq") {
    return (
      <div className="py-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-800 mb-4 text-center">{title}</h2>
          <p className="text-lg text-gray-600 mb-12 text-center">{description}</p>
          
          <div className="space-y-4">
            {content.faqs?.map((faq: any, i: number) => (
              <details
                key={i}
                className="group bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden"
              >
                <summary className="flex items-center justify-between p-6 cursor-pointer hover:bg-gray-50 transition-colors">
                  <span className="font-semibold text-lg text-gray-800">{faq.question}</span>
                  <span className="text-purple-500 group-open:rotate-180 transition-transform text-xl">⌄</span>
                </summary>
                <div className="px-6 pb-6 text-gray-700 leading-relaxed border-t border-gray-100">
                  <div className="pt-4 text-lg">{faq.answer}</div>
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (type === "contact") {
    return (
      <div className="py-20">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">{title}</h2>
          <p className="text-xl text-gray-300 mb-16">{description}</p>
          
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
                <div className="text-4xl mb-4">📧</div>
                <h3 className="text-xl font-bold mb-2">Email</h3>
                <p className="text-gray-300 text-lg">{content.email}</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
                <div className="text-4xl mb-4">📞</div>
                <h3 className="text-xl font-bold mb-2">Điện thoại</h3>
                <p className="text-gray-300 text-lg">{content.phone}</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
                <div className="text-4xl mb-4">🏠</div>
                <h3 className="text-xl font-bold mb-2">Địa chỉ</h3>
                <p className="text-gray-300 text-lg">{content.address}</p>
              </div>
            </div>
            
            {content.socialLinks && (
              <div>
                <h3 className="text-2xl font-bold mb-8">🌐 Kết nối với chúng tôi</h3>
                <div className="space-y-4">
                  {content.socialLinks.map((social: any, i: number) => (
                    <a
                      key={i}
                      href={social.url}
                      className="flex items-center gap-4 bg-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/20 transition-colors"
                    >
                      <div className="text-2xl">🔗</div>
                      <span className="text-lg font-medium capitalize">{social.platform}</span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // More sections...
  return <AdditionalSections type={type} content={content} title={title} description={description} />;
}

/**
 * Component cho các section bổ sung
 */
function AdditionalSections({ type, content, title, description }: { type: string; content: any; title: string; description: string }) {
  if (type === "gallery") {
    return (
      <div className="py-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-800 mb-4 text-center">{title}</h2>
          <p className="text-lg text-gray-600 mb-12 text-center">{description}</p>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {content.images?.map((img: any, i: number) => (
              <div key={i} className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all">
                <img
                  src={getImageUrl(img.url)}
                  alt={`Gallery ${i + 1}`}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (type === "registration_form") {
    return (
      <div className="py-16">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-800 mb-4 text-center">{title}</h2>
          <p className="text-lg text-gray-600 mb-12 text-center">{description}</p>
          
          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert(content.successMessage || "Đăng ký thành công!");
            }}
            className="bg-white rounded-3xl p-12 shadow-2xl border border-gray-100"
          >
            <div className="space-y-8">
             <div className="space-y-8">
  {content.fields?.map((field: any, i: number) => (
    <div key={i} className="space-y-3">
      <label className="block text-lg font-semibold text-gray-800">
        {field.label} {field.required && <span className="text-red-500">*</span>}
      </label>

      {/* Text, Email, Phone, Number, Password */}
      {["text", "email", "tel", "phone", "number", "password"].includes(field.type) && (
        <input
          type={field.type === "phone" ? "tel" : field.type}
          required={field.required}
          placeholder={field.placeholder || ""}
          className="w-full px-6 py-4 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-lg"
        />
      )}

      {/* Select */}
      {field.type === "select" && (
        <select
          className="w-full px-6 py-4 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-lg"
          required={field.required}
        >
          <option value="">-- Chọn {field.label.toLowerCase()} --</option>
          {field.options?.map((opt: any, oi: number) => (
            <option key={oi} value={opt.value}>
              {opt.value}
            </option>
          ))}
        </select>
      )}

      {/* Textarea */}
      {field.type === "textarea" && (
        <textarea
          required={field.required}
          placeholder={field.placeholder || ""}
          rows={4}
          className="w-full px-6 py-4 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all resize-none text-lg"
        />
      )}

      {/* Checkbox */}
      {field.type === "checkbox" && (
        <div className="flex flex-col gap-2">
          {field.options?.map((opt: any, oi: number) => (
            <label key={oi} className="inline-flex items-center gap-3">
              <input
                type="checkbox"
                value={opt.value}
                required={field.required}
                className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <span className="text-gray-700">{opt.label || opt.value}</span>
            </label>
          ))}
        </div>
      )}

      {/* Radio */}
      {field.type === "radio" && (
        <div className="flex flex-col gap-2">
          {field.options?.map((opt: any, oi: number) => (
            <label key={oi} className="inline-flex items-center gap-3">
              <input
                type="radio"
                name={`radio-${i}`}
                value={opt.value}
                required={field.required}
                className="w-5 h-5 text-blue-600 border-gray-300 focus:ring-blue-500"
              />
              <span className="text-gray-700">{opt.label || opt.value}</span>
            </label>
          ))}
        </div>
      )}

      {/* Date */}
      {field.type === "date" && (
        <input
          type="date"
          required={field.required}
          className="w-full px-6 py-4 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-lg"
        />
      )}
    </div>
  ))}
</div>

            </div>

            <button
              type="submit"
              className="w-full mt-12 bg-gradient-to-r from-blue-500 to-purple-500 text-white py-5 px-8 rounded-2xl font-bold text-xl hover:from-blue-600 hover:to-purple-600 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              {content.submitButtonText || "Gửi đăng ký"} ✨
            </button>
          </form>
        </div>
      </div>
    );
  }

  if (type === "roadmap") {
    return (
      <div className="py-16">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-800 mb-4 text-center">{title}</h2>
          <p className="text-lg text-gray-600 mb-16 text-center">{description}</p>
          
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-blue-400 to-purple-400"></div>
            
            <div className="space-y-16">
              {content.milestones?.map((milestone: any, i: number) => (
                <div key={i} className={`flex items-center ${i % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                  {/* Content */}
                  <div className="w-5/12">
                    <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
                      <div className="text-center mb-4">
                        <span className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 py-2 rounded-full font-bold">
                          {milestone.year}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-gray-800 mb-3">{milestone.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{milestone.description}</p>
                      {milestone.status && (
                        <span className={`inline-block mt-4 px-3 py-1 rounded-full text-sm font-medium ${
                          milestone.status === 'completed' 
                            ? 'bg-green-100 text-green-800'
                            : milestone.status === 'upcoming'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {milestone.status === 'completed' ? '✅ Hoàn thành' :
                           milestone.status === 'upcoming' ? '🔜 Sắp tới' : '⏳ Đang thực hiện'}
                        </span>
                      )}
                    </div>
                  </div>
                  
                  {/* Center dot */}
                  <div className="w-2/12 flex justify-center">
                    <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full shadow-lg z-10"></div>
                  </div>
                  
                  {/* Empty space */}
                  <div className="w-5/12"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === "features") {
    return (
      <div className="py-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-800 mb-4 text-center">{title}</h2>
          <p className="text-lg text-gray-600 mb-16 text-center">{description}</p>
          
          <div className="grid md:grid-cols-2 gap-8">
            {content.features?.map((feature: any, i: number) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all hover:scale-105 border border-gray-100"
              >
                <div className="flex items-start gap-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-400 rounded-2xl flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                    {i + 1}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-800 mb-4">{feature.title}</h3>
                    <p className="text-gray-600 leading-relaxed text-lg whitespace-pre-line">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Default fallback
  return (
    <div className="py-16">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">{title}</h2>
        <p className="text-lg text-gray-600 mb-8">{description}</p>
        <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
          <div className="text-6xl mb-4">📄</div>
          <p className="text-gray-500">Section type: <span className="font-mono bg-gray-100 px-2 py-1 rounded">{type}</span></p>
        </div>
      </div>
    </div>
  );
}
