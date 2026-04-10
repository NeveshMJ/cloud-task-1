import React, { useState, useEffect } from 'react';
import { courseAPI, enrollmentAPI } from '../api/index';
import '../styles/Dashboard.css';

const UserDashboard = () => {
  const [courses, setCourses] = useState([]);
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('all-courses');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [coursesRes, enrollmentsRes] = await Promise.all([
        courseAPI.getAllCourses(),
        enrollmentAPI.getUserEnrollments(),
      ]);
      setCourses(coursesRes.data.courses);
      setEnrolledCourses(enrollmentsRes.data.enrollments.map((e) => e.course._id));
    } catch (err) {
      setError('Failed to fetch data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleEnroll = async (courseId) => {
    try {
      await enrollmentAPI.enrollCourse({ courseId });
      setEnrolledCourses([...enrolledCourses, courseId]);
      alert('Enrolled successfully!');
    } catch (err) {
      alert(err.response?.data?.message || 'Enrollment failed');
    }
  };

  const handleUnenroll = async (courseId) => {
    try {
      await enrollmentAPI.unenrollCourse(courseId);
      setEnrolledCourses(enrolledCourses.filter((id) => id !== courseId));
      alert('Unenrolled successfully!');
    } catch (err) {
      alert(err.response?.data?.message || 'Unenroll failed');
    }
  };

  if (loading) return <div className="dashboard-container"><p>Loading...</p></div>;

  return (
    <div className="dashboard-container">
      <h1>User Dashboard</h1>
      <div className="tabs">
        <button
          className={`tab-btn ${activeTab === 'all-courses' ? 'active' : ''}`}
          onClick={() => setActiveTab('all-courses')}
        >
          All Courses
        </button>
        <button
          className={`tab-btn ${activeTab === 'my-courses' ? 'active' : ''}`}
          onClick={() => setActiveTab('my-courses')}
        >
          My Courses ({enrolledCourses.length})
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      {activeTab === 'all-courses' && (
        <div className="courses-grid">
          {courses.length === 0 ? (
            <p>No courses available</p>
          ) : (
            courses.map((course) => (
              <div key={course._id} className="course-card">
                <h3>{course.name}</h3>
                <p>{course.description}</p>
                <p className="price">Price: ${course.price || 'Free'}</p>
                {enrolledCourses.includes(course._id) ? (
                  <button
                    className="btn-enrolled"
                    onClick={() => handleUnenroll(course._id)}
                  >
                    Unenroll
                  </button>
                ) : (
                  <button
                    className="btn-enroll"
                    onClick={() => handleEnroll(course._id)}
                  >
                    Enroll Now
                  </button>
                )}
              </div>
            ))
          )}
        </div>
      )}

      {activeTab === 'my-courses' && (
        <div className="courses-grid">
          {courses.filter((c) => enrolledCourses.includes(c._id)).length === 0 ? (
            <p>You haven't enrolled in any courses yet</p>
          ) : (
            courses
              .filter((c) => enrolledCourses.includes(c._id))
              .map((course) => (
                <div key={course._id} className="course-card enrolled">
                  <h3>{course.name}</h3>
                  <p>{course.description}</p>
                  <p className="price">Price: ${course.price || 'Free'}</p>
                  <span className="enrolled-badge">✓ Enrolled</span>
                  <button
                    className="btn-enrolled"
                    onClick={() => handleUnenroll(course._id)}
                  >
                    Unenroll
                  </button>
                </div>
              ))
          )}
        </div>
      )}
    </div>
  );
};

export default UserDashboard;
