import React, { useState, useEffect } from 'react';
import { courseAPI, enrollmentAPI } from '../api/index';
import '../styles/Dashboard.css';

const AdminDashboard = () => {
  const [courses, setCourses] = useState([]);
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('courses');
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
  });
  const [editingCourseId, setEditingCourseId] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [coursesRes, enrollmentsRes] = await Promise.all([
        courseAPI.getAllCourses(),
        enrollmentAPI.getAllEnrollments(),
      ]);
      setCourses(coursesRes.data.courses);
      setEnrollments(enrollmentsRes.data.enrollments);
    } catch (err) {
      setError('Failed to fetch data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleFormChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleAddCourse = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.description) {
      alert('Please fill in all required fields');
      return;
    }

    try {
      const courseData = {
        name: formData.name,
        description: formData.description,
        price: formData.price || 0,
      };

      if (editingCourseId) {
        await courseAPI.updateCourse(editingCourseId, courseData);
        alert('Course updated successfully');
        setEditingCourseId(null);
      } else {
        await courseAPI.createCourse(courseData);
        alert('Course added successfully');
      }

      setFormData({ name: '', description: '', price: '' });
      fetchData();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to save course');
    }
  };

  const handleDeleteCourse = async (courseId) => {
    if (window.confirm('Are you sure you want to delete this course?')) {
      try {
        await courseAPI.deleteCourse(courseId);
        alert('Course deleted successfully');
        fetchData();
      } catch (err) {
        alert(err.response?.data?.message || 'Failed to delete course');
      }
    }
  };

  const handleEditCourse = (course) => {
    setFormData({
      name: course.name,
      description: course.description,
      price: course.price || '',
    });
    setEditingCourseId(course._id);
    setActiveTab('courses');
  };

  if (loading) return <div className="dashboard-container"><p>Loading...</p></div>;

  return (
    <div className="dashboard-container">
      <h1>Admin Dashboard</h1>
      <div className="tabs">
        <button
          className={`tab-btn ${activeTab === 'courses' ? 'active' : ''}`}
          onClick={() => setActiveTab('courses')}
        >
          Manage Courses
        </button>
        <button
          className={`tab-btn ${activeTab === 'enrollments' ? 'active' : ''}`}
          onClick={() => setActiveTab('enrollments')}
        >
          View Enrollments
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      {activeTab === 'courses' && (
        <div className="admin-section">
          <div className="form-section">
            <h2>{editingCourseId ? 'Edit Course' : 'Add New Course'}</h2>
            <form onSubmit={handleAddCourse}>
              <div className="form-group">
                <label>Course Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleFormChange}
                  placeholder="Enter course name"
                  required
                />
              </div>
              <div className="form-group">
                <label>Description *</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleFormChange}
                  placeholder="Enter course description"
                  rows="4"
                  required
                ></textarea>
              </div>
              <div className="form-group">
                <label>Price (Optional)</label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleFormChange}
                  placeholder="Enter course price"
                  min="0"
                />
              </div>
              <button type="submit" className="btn-submit">
                {editingCourseId ? 'Update Course' : 'Add Course'}
              </button>
              {editingCourseId && (
                <button
                  type="button"
                  className="btn-cancel"
                  onClick={() => {
                    setEditingCourseId(null);
                    setFormData({ name: '', description: '', price: '' });
                  }}
                >
                  Cancel
                </button>
              )}
            </form>
          </div>

          <div className="courses-section">
            <h2>All Courses ({courses.length})</h2>
            {courses.length === 0 ? (
              <p>No courses yet. Add one to get started!</p>
            ) : (
              <table className="courses-table">
                <thead>
                  <tr>
                    <th>Course Name</th>
                    <th>Description</th>
                    <th>Price</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {courses.map((course) => (
                    <tr key={course._id}>
                      <td>{course.name}</td>
                      <td>{course.description}</td>
                      <td>${course.price || 'Free'}</td>
                      <td>
                        <button
                          className="btn-edit"
                          onClick={() => handleEditCourse(course)}
                        >
                          Edit
                        </button>
                        <button
                          className="btn-delete"
                          onClick={() => handleDeleteCourse(course._id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      )}

      {activeTab === 'enrollments' && (
        <div className="admin-section">
          <h2>User Enrollments</h2>
          {enrollments.length === 0 ? (
            <p>No enrollments yet</p>
          ) : (
            <table className="enrollments-table">
              <thead>
                <tr>
                  <th>User Name</th>
                  <th>Email</th>
                  <th>Course Name</th>
                  <th>Enrolled Date</th>
                </tr>
              </thead>
              <tbody>
                {enrollments.map((enrollment) => (
                  <tr key={enrollment._id}>
                    <td>{enrollment.user.name}</td>
                    <td>{enrollment.user.email}</td>
                    <td>{enrollment.course.name}</td>
                    <td>{new Date(enrollment.enrolledAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
