import React, { useState } from 'react';
import LoginForm from './components/LoginForm';
import StudentForm from './components/StudentForm';
import StudentList from './components/StudentList';

interface Student {
  _id: string;
  fullName: string;
  email: string;
  phone: string;
  dob: string;
  gender: string;
  address: string;
  course: string;
  password: string;
}

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [showRegistration, setShowRegistration] = useState(false);
  const [editStudent, setEditStudent] = useState<Student | null>(null);
  const [editId, setEditId] = useState<string | null>(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleLoginSuccess = (token: string) => {
    localStorage.setItem('token', token);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsAuthenticated(false);
    setShowForm(false);
    setShowRegistration(false);
    setEditStudent(null);
    setEditId(null);
  };

  const handleShowForm = () => {
    setShowForm(true);
    setEditStudent(null);
    setEditId(null);
  };

  const handleShowRegistration = () => {
    setShowRegistration(true);
    setEditStudent(null);
    setEditId(null);
  };

  const handleShowLogin = () => {
    setShowRegistration(false);
  };

  // const handleHideForm = () => {
  //   setShowForm(false);
  //   setEditStudent(null);
  //   setEditId(null);
  // };

  const handleEdit = (student: Student, id: string) => {
    setEditStudent(student);
    setEditId(id);
    setShowForm(true);
  };

  const handleFormSuccess = () => {
    setShowForm(false);
    setShowRegistration(false);
    setEditStudent(null);
    setEditId(null);
    setRefreshTrigger(prev => prev + 1);
  };

  const handleRegistrationSuccess = () => {
    setShowRegistration(false);
    setRefreshTrigger(prev => prev + 1);
  };

  if (!isAuthenticated) {
    if (showRegistration) {
      return (
        <div className="min-h-screen bg-gray-100">
          <nav className="bg-indigo-600 shadow-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between h-16">
                <div className="flex items-center">
                  <h1 className="text-white text-xl font-bold">Student Management System</h1>
                </div>
                <button
                  onClick={handleShowLogin}
                  className="bg-white text-indigo-600 px-4 py-2 rounded-md font-medium hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-white"
                >
                  Back to Login
                </button>
              </div>
            </div>
          </nav>
          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <StudentForm onSuccess={handleRegistrationSuccess} />
          </main>
        </div>
      );
    }
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-lg shadow-md">
          <div>
            <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
              Student Management System
            </h2>
            <p className="mt-2 text-center text-sm text-gray-600">
              Welcome! Please choose an option below
            </p>
          </div>
          <div className="mt-8 space-y-4">
            <button
              onClick={handleShowRegistration}
              className="w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Register New Student
            </button>
            <button
              onClick={() => {}}
              className="w-full flex justify-center py-3 px-4 border border-indigo-600 text-sm font-medium rounded-md text-indigo-600 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Login
            </button>
          </div>
          <LoginForm onLoginSuccess={handleLoginSuccess} />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-indigo-600 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-white text-xl font-bold">Student Management System</h1>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={handleShowForm}
                className="bg-white text-indigo-600 px-4 py-2 rounded-md font-medium hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-white"
              >
                Add Student
              </button>
              <button
                onClick={handleLogout}
                className="bg-indigo-700 text-white px-4 py-2 rounded-md font-medium hover:bg-indigo-800 focus:outline-none focus:ring-2 focus:ring-white"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {showForm ? (
          <StudentForm
            onSuccess={handleFormSuccess}
            editData={editStudent}
            editId={editId || undefined}
          />
        ) : (
          <StudentList
            onEdit={handleEdit}
            refreshTrigger={refreshTrigger}
          />
        )}
      </main>
    </div>
  );
};

export default App;
