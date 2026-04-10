import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const getToken = () => localStorage.getItem('token');

const apiClient = axios.create({
  baseURL: API_BASE_URL,
});

apiClient.interceptors.request.use(
  (config) => {
    const token = getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Auth API
export const authAPI = {
  signup: (data) => apiClient.post('/auth/signup', data),
  login: (data) => apiClient.post('/auth/login', data),
  adminLogin: (data) => apiClient.post('/auth/admin-login', data),
  getCurrentUser: () => apiClient.get('/auth/me'),
};

// Course API
export const courseAPI = {
  getAllCourses: () => apiClient.get('/courses'),
  getCourseById: (id) => apiClient.get(`/courses/${id}`),
  createCourse: (data) => apiClient.post('/courses', data),
  updateCourse: (id, data) => apiClient.put(`/courses/${id}`, data),
  deleteCourse: (id) => apiClient.delete(`/courses/${id}`),
  getCourseEnrollments: (id) => apiClient.get(`/courses/${id}/enrollments`),
};

// Enrollment API
export const enrollmentAPI = {
  enrollCourse: (data) => apiClient.post('/enrollments', data),
  getUserEnrollments: () => apiClient.get('/enrollments/user/my-enrollments'),
  getAllEnrollments: () => apiClient.get('/enrollments'),
  unenrollCourse: (courseId) => apiClient.delete(`/enrollments/${courseId}`),
};

export default apiClient;
