import request from '../utils/request';
import { OnlineCourseFilters, OnlineCourseItem, OnlineCourseResponse } from '../type/onlineCourse';

const API_BASE = '/public/landings';

export const getOnlineCourses = async (
  page = 1, 
  limit = 10, 
  filters: OnlineCourseFilters = {}
): Promise<OnlineCourseResponse> => {
  const params = new URLSearchParams({
    page: page.toString(),
    limit: limit.toString(),
    ...Object.fromEntries(Object.entries(filters).filter(([_, v]) => v))
  });

  // ✅ Thêm generic <OnlineCourseResponse>
  const response = await request.get<OnlineCourseResponse>(`${API_BASE}?${params}`);
  return response.data;
};

export const getOnlineCourseById = async (id: number): Promise<OnlineCourseItem> => {
  // ✅ Thêm generic <{ data: OnlineCourseItem }>
  const response = await request.get<{ data: OnlineCourseItem }>(`${API_BASE}/${id}`);
  return response.data.data;
};
