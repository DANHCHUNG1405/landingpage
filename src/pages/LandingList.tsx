import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getOnlineCourses } from "../service/api";
import { OnlineCourseItem } from "../type/onlineCourse";

export default function LandingList() {
  const navigate = useNavigate();
  const [landings, setLandings] = useState<OnlineCourseItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const loadLandings = async (page: number = 1) => {
    try {
      setLoading(true);
      const response = await getOnlineCourses(page, 12); // 12 items per page
      setLandings(response.data);
      setTotalPages(response.pagination.totalPages);
      setCurrentPage(page);
    } catch (err: any) {
      setError(err.message || "Có lỗi xảy ra khi tải danh sách");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLandings();
  }, []);

  const handleSelectLanding = (landingId: number) => {
    navigate(`/landing/${landingId}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 font-medium">Đang tải danh sách landing pages...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 to-red-100 flex items-center justify-center">
        <div className="text-center p-8 bg-white rounded-2xl shadow-xl max-w-md">
          <div className="text-6xl mb-4">❌</div>
          <p className="text-red-600 font-semibold text-lg mb-4">{error}</p>
          <button
            onClick={() => loadLandings(currentPage)}
            className="bg-red-500 text-white px-6 py-3 rounded-lg hover:bg-red-600 transition-colors"
          >
            Thử lại
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-6 py-16 text-center">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
            🚀 Landing Pages
          </h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Khám phá các khóa học và landing pages tuyệt vời. Chọn một khóa học để xem chi tiết!
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {landings.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">📄</div>
            <h2 className="text-2xl font-semibold text-gray-700 mb-2">
              Chưa có landing page nào
            </h2>
            <p className="text-gray-500">
              Hãy tạo landing page đầu tiên của bạn!
            </p>
          </div>
        ) : (
          <>
            {/* Landing Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
              {landings.map((landing) => (
                <LandingCard
                  key={landing.id}
                  landing={landing}
                  onSelect={() => handleSelectLanding(Number(landing.id))}
                />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-2">
                <button
                  onClick={() => loadLandings(currentPage - 1)}
                  disabled={currentPage === 1}
                  className={`px-4 py-2 rounded-lg transition-all ${
                    currentPage === 1
                      ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                      : "bg-white text-gray-700 hover:bg-gray-50 shadow-md border"
                  }`}
                >
                  ← Trước
                </button>

                <div className="flex gap-1">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <button
                      key={page}
                      onClick={() => loadLandings(page)}
                      className={`w-10 h-10 rounded-lg transition-all ${
                        page === currentPage
                          ? "bg-gradient-to-r from-indigo-500 to-blue-500 text-white shadow-lg"
                          : "bg-white text-gray-700 hover:bg-gray-50 border"
                      }`}
                    >
                      {page}
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => loadLandings(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className={`px-4 py-2 rounded-lg transition-all ${
                    currentPage === totalPages
                      ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                      : "bg-white text-gray-700 hover:bg-gray-50 shadow-md border"
                  }`}
                >
                  Sau →
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

/**
 * Component card cho từng landing page
 */
interface LandingCardProps {
  landing: OnlineCourseItem;
  onSelect: () => void;
}

function LandingCard({ landing, onSelect }: LandingCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "published":
        return "bg-green-100 text-green-800 border-green-200";
      case "draft":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "archived":
        return "bg-gray-100 text-gray-800 border-gray-200";
      default:
        return "bg-blue-100 text-blue-800 border-blue-200";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "published":
        return "🌐";
      case "draft":
        return "📝";
      case "archived":
        return "📦";
      default:
        return "📄";
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("vi-VN", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div className="group relative bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-2xl hover:scale-105 transition-all duration-300 cursor-pointer">
      {/* Header với gradient */}
      <div className="bg-gradient-to-r from-indigo-500 to-purple-500 p-4 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-2">
            <span className="text-2xl">🎓</span>
            <span
              className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(
                landing.status
              )} bg-white/90`}
            >
              {getStatusIcon(landing.status)} {landing.status.toUpperCase()}
            </span>
          </div>
          <h3 className="font-bold text-lg leading-tight line-clamp-2">
            {landing.title}
          </h3>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full -translate-y-10 translate-x-10"></div>
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Description */}
        <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">
          {landing.description || "Chưa có mô tả"}
        </p>

        {/* SEO Info */}
        {landing.seoTitle && (
          <div className="mb-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
            <h4 className="font-semibold text-blue-800 text-sm mb-1">
              SEO Title:
            </h4>
            <p className="text-blue-700 text-xs line-clamp-2">
              {landing.seoTitle}
            </p>
          </div>
        )}

        {/* Stats */}
        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <span>📅</span>
            <span>Tạo: {formatDate(landing.createdAt || "")}</span>
          </div>
          
          {landing.sections && (
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <span>📑</span>
              <span>{landing.sections.length} sections</span>
            </div>
          )}

          {landing.templateId && (
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <span>🎨</span>
              <span>Template #{landing.templateId}</span>
            </div>
          )}
        </div>

        {/* Action Button */}
        <button
          onClick={onSelect}
          className="w-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white py-3 px-4 rounded-xl font-semibold text-sm hover:from-indigo-600 hover:to-purple-600 transition-all shadow-md hover:shadow-lg group-hover:scale-105"
        >
          Xem Landing Page ✨
        </button>
      </div>

      {/* Hover overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-transparent to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
    </div>
  );
}