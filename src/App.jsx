// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// import { AuthProvider } from './context/AuthContext';
// import { ThemeProvider } from './context/ThemeContext';
// import Header from './components/Header';
// import Footer from './components/Footer';
// import TaskList from './components/TaskList';
// import AddTask from './components/AddTask';
// import TaskDetails from './components/TaskDetails';
// import Login from './components/Login';
// import DashboardLayout from './components/DashboardLayout';
// import DashboardTasks from './components/DashboardTasks';
// import UserProfile from './components/UserProfile';
// import ActivityHistory from './components/ActivityHistory';
// import ProtectedRoute from './components/ProtectedRoute';
// import Signup from './components/Signup';
// import './App.css';

// function App() {
//   return (
//     <Router>
//       <ThemeProvider>
//         <AuthProvider>
//           <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900 transition-colors">
//             <Header />
//             <main className="flex-grow container mx-auto px-4 py-8">
//               <Routes>
//                 {/* Public Routes */}
//                 <Route path="/" element={<Navigate to="/tasks" replace />} />
//                 <Route path="/tasks" element={<TaskList />} />
//                 <Route path="/add-task" element={<AddTask />} />
//                 <Route path="/tasks/:id" element={<TaskDetails />} />
//                 <Route path="/signup" element={<Signup />} />

//                 <Route path="/login" element={<Login />} />
//                 <Route path="/activity" element={<ActivityHistory />} />

//                 {/* Protected Dashboard Routes */}
//                 <Route path="/dashboard" element={
//   <ProtectedRoute>
//     <DashboardLayout />
//   </ProtectedRoute>
// }>
//   <Route index element={<Navigate to="/dashboard/tasks" replace />} />
//   <Route path="tasks" element={<DashboardTasks />} />
//   <Route path="profile" element={<UserProfile />} />
// </Route>
                 

//                 {/* Catch-all route */}
//                 <Route path="*" element={
//                   <div className="text-center py-16">
//                     <h1 className="text-4xl font-bold text-gray-800 dark:text-white mb-4">404</h1>
//                     <p className="text-gray-600 dark:text-gray-300">Page not found</p>
//                   </div>
//                 } />
//               </Routes>
//             </main>
//             <Footer />
//           </div>
//         </AuthProvider>
//       </ThemeProvider>
//     </Router>
//   );
// }

// export default App;
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import Header from './components/Header';
import Footer from './components/Footer';
import TaskList from './components/TaskList';
import AddTask from './components/AddTask';
import TaskDetails from './components/TaskDetails';
import Login from './components/Login';
import Signup from './components/Signup';
import DashboardLayout from './components/DashboardLayout';
import DashboardTasks from './components/DashboardTasks';
import UserProfile from './components/UserProfile';
import ActivityHistory from './components/ActivityHistory';
import ProtectedRoute from './components/ProtectedRoute';

import './App.css';

function App() {
  return (
    <Router>
      <ThemeProvider>
        <AuthProvider>
          <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900 transition-colors">
            <Header />
            <main className="flex-grow container mx-auto px-4 py-8">
              <Routes>
                {/* Public Routes */}
                <Route path="/" element={<Navigate to="/tasks" replace />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                {/* <Route path="/terms" element={<TermsOfService />} /> */}
                {/* <Route path="/privacy" element={<PrivacyPolicy />} /> */}

                {/* Protected Routes - Require Login */}
                <Route path="/tasks" element={
                  <ProtectedRoute>
                    <TaskList />
                  </ProtectedRoute>
                } />
                
                <Route path="/add-task" element={
                  <ProtectedRoute>
                    <AddTask />
                  </ProtectedRoute>
                } />
                
                <Route path="/tasks/:id" element={
                  <ProtectedRoute>
                    <TaskDetails />
                  </ProtectedRoute>
                } />
                
                <Route path="/activity" element={
                  <ProtectedRoute>
                    <ActivityHistory />
                  </ProtectedRoute>
                } />

                {/* Protected Dashboard Routes */}
                <Route path="/dashboard" element={
                  <ProtectedRoute>
                    <DashboardLayout />
                  </ProtectedRoute>
                }>
                  <Route index element={<Navigate to="/dashboard/tasks" replace />} />
                  <Route path="tasks" element={<DashboardTasks />} />
                  <Route path="profile" element={<UserProfile />} />
                </Route>

                {/* Catch-all route */}
                <Route path="*" element={
                  <div className="text-center py-16">
                    <h1 className="text-4xl font-bold text-gray-800 dark:text-white mb-4">404</h1>
                    <p className="text-gray-600 dark:text-gray-300">Page not found</p>
                  </div>
                } />
              </Routes>
            </main>
            <Footer />
          </div>
        </AuthProvider>
      </ThemeProvider>
    </Router>
  );
}

export default App;