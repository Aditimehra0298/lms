/**
 * API Service for connecting React to Node.js Backend
 * Handles all HTTP requests to the backend
 */

// Dev/preview: use /api so Vite proxies to the backend (see vite.config.js). Set VITE_API_URL for production.
const API_BASE_URL =
  import.meta.env.VITE_API_URL ||
  (import.meta.env.DEV ? '/api' : 'http://localhost:5001/api');

// Get stored token
const getToken = () => localStorage.getItem('authToken');

// Default headers
const getHeaders = (includeAuth = true) => {
  const headers = {
    'Content-Type': 'application/json',
  };
  
  if (includeAuth) {
    const token = getToken();
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
  }
  
  return headers;
};

// Generic fetch wrapper
const apiRequest = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  
  try {
    const response = await fetch(url, {
      ...options,
      headers: {
        ...getHeaders(options.auth !== false),
        ...options.headers,
      },
    });

    const text = await response.text();
    let data;
    try {
      data = text ? JSON.parse(text) : {};
    } catch {
      if (!response.ok) {
        throw new Error(
          text?.slice(0, 120) || `Server error (${response.status}). Is the backend running on port 5001?`
        );
      }
      throw new Error('Invalid JSON from server');
    }

    if (!response.ok) {
      throw new Error(data.message || 'API request failed');
    }

    return data;
  } catch (error) {
    console.error(`API Error (${endpoint}):`, error.message);
    if (error.message === 'Failed to fetch' || error.name === 'TypeError') {
      throw new Error(
        'API not running. From project root run: npm run dev:all  — or two terminals: (1) cd backend && npm run dev  (2) npm run dev'
      );
    }
    throw error;
  }
};

// ============ AUTH APIs ============

export const auth = {
  /**
   * Login with email/mobile and password
   */
  login: async (credentials) => {
    const response = await apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
      auth: false,
    });
    
    return response;
  },

  /**
   * Register new user
   */
  register: async (userData) => {
    return apiRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
      auth: false,
    });
  },

  /**
   * Logout current user
   */
  logout: () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('currentUser');
  },

  /**
   * Get current user info
   */
  getCurrentUser: async () => {
    return apiRequest('/auth/me');
  },

  /**
   * Check if user is logged in
   */
  isLoggedIn: () => {
    return !!getToken();
  },

  /**
   * Get stored user from localStorage
   */
  getStoredUser: () => {
    const userStr = localStorage.getItem('currentUser');
    return userStr ? JSON.parse(userStr) : null;
  },

  /**
   * Update current user's profile (name, email, mobile, biography)
   */
  updateProfile: (data) =>
    apiRequest('/auth/profile', { method: 'PATCH', body: JSON.stringify(data) }),
};

// Also export as authAPI for backwards compatibility
export const authAPI = auth;

// ============ USERS APIs (Admin) ============

export const usersAPI = {
  /**
   * Get all users with pagination and filters
   */
  getAll: async (params = {}) => {
    const queryParams = new URLSearchParams(params).toString();
    return apiRequest(`/users?${queryParams}`);
  },

  /**
   * Get single user by ID
   */
  getById: async (id) => {
    return apiRequest(`/users/${id}`);
  },

  /**
   * Get courses enrolled by user (for View modal)
   */
  getCourses: async (userId) => {
    return apiRequest(`/users/${userId}/courses`);
  },

  /**
   * Create new user
   */
  create: async (userData) => {
    return apiRequest('/users', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  },

  /**
   * Update user
   */
  update: async (id, userData) => {
    return apiRequest(`/users/${id}`, {
      method: 'PUT',
      body: JSON.stringify(userData),
    });
  },

  /**
   * Delete user
   */
  delete: async (id) => {
    return apiRequest(`/users/${id}`, {
      method: 'DELETE',
    });
  },

  /**
   * Get user statistics
   */
  getStats: async () => {
    return apiRequest('/users/stats/overview');
  },
};

/** DB status for admin (AWS RDS or local) */
export const getDbHealth = () => apiRequest('/health/db');

// ============ DATA APIs (all from database – no hardcoded) ============

export const dataAPI = {
  getRoles: () => apiRequest('/roles'),
  getCategories: () => apiRequest('/categories'),
  syncCategories: () => apiRequest('/categories/sync', { method: 'POST' }),
  getCourses: (params) => apiRequest(`/courses${params ? `?${new URLSearchParams(params)}` : ''}`),
  getCourseById: (id) => apiRequest(`/courses/${id}`),
  getExamsByCourse: (courseId) => apiRequest(`/courses/${courseId}/exams`),
  getQuestionsByCourse: (courseId, examType) => {
    const params = new URLSearchParams({ course_id: courseId });
    if (examType !== undefined && examType !== '') params.set('exam_type', examType);
    return apiRequest(`/questions?${params}`);
  },
  getTrainings: () => apiRequest('/trainings'),
  getChaptersByTraining: (trainingId) => apiRequest(`/trainings/${trainingId}/chapters`),
  addChapter: (trainingId, data) =>
    apiRequest(`/trainings/${trainingId}/chapters`, { method: 'POST', body: JSON.stringify(data) }),
  getEnrollments: () => apiRequest('/enrollments'),
  getCompanies: () => apiRequest('/companies'),
  getCompanyCandidates: (companyId) => apiRequest(`/companies/${companyId}/candidates`),
  getCompanyPayments: (companyId) => apiRequest(`/companies/${companyId}/payments`),
  getCoupons: () => apiRequest('/coupons'),
  updateCoupon: (id, data) => apiRequest(`/coupons/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  getPages: () => apiRequest('/pages'),
  getPage: (id) => apiRequest(`/pages/${id}`),
  updatePage: (id, data) => apiRequest(`/pages/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  getElearningCourses: () => apiRequest('/elearning/courses'),
  getElearningCandidates: () => apiRequest('/elearning/candidates'),
  getElearningCandidatesByCourse: (courseId) => apiRequest(`/elearning/courses/${courseId}/candidates`),
  getElearningExamStatus: (enrollId) => apiRequest(`/elearning/candidates/${enrollId}/exam-status`),
  getCandidatesList: () => apiRequest('/candidates/list'),
  getOrders: () => apiRequest('/orders'),
  getExamReview: (enrollId) => apiRequest(`/exam/review/${enrollId}`),
  getExamReviewByUser: (userId, courseId) => apiRequest(`/exam/review/by-user/${userId}/${courseId}`),
  getReviews: () => apiRequest('/reviews'),
  updateReviewStatus: (ratingId, status) =>
    apiRequest(`/reviews/${ratingId}/status`, { method: 'PATCH', body: JSON.stringify({ status }) }),
};

/** Public endpoints (no auth) – for landing/dashboard course lists */
export const publicAPI = {
  getCourses: () => apiRequest('/courses/public', { auth: false }),
  getCategories: () => apiRequest('/categories/public', { auth: false }),
};

// Export default API object
export default {
  auth,
  users: usersAPI,
  data: dataAPI,
  public: publicAPI,
};
