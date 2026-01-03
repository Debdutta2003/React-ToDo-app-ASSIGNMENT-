import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';

const UserProfile = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalTasks: 0,
    completedTasks: 0,
    pendingTasks: 0,
    completionRate: 0
  });
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUserData();
  }, []);

 const fetchUserData = async () => {
  try {
    // Fetch only current user's tasks
    const tasksResponse = await api.get('/tasks');
    const userTasks = tasksResponse.data.filter(task => 
      task.userId === user?.id || (user?.id === undefined && task.userId === null)
    );

    // Calculate statistics from user's tasks only
    const completedTasks = userTasks.filter(t => t.status === 'Completed');
    const pendingTasks = userTasks.filter(t => t.status === 'Pending');
    
    const completionRate = userTasks.length > 0 
      ? Math.round((completedTasks.length / userTasks.length) * 100)
      : 0;

    setStats({
      totalTasks: userTasks.length,
      completedTasks: completedTasks.length,
      pendingTasks: pendingTasks.length,
      completionRate
    });

    // ... rest of the code ...
  } catch (error) {
    console.error('Error fetching user data:', error);
  } finally {
    setLoading(false);
  }
};
  

  const formatDate = (dateString) => {
    if (!dateString) return 'Today';
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      });
    } catch (error) {
      return 'Today';
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px]">
        <div className="spinner w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full mb-4"></div>
        <p className="text-gray-600 dark:text-gray-300">Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">User Profile</h1>
        <p className="text-gray-600 dark:text-gray-300 mt-2">
          Welcome back, <span className="font-semibold">{user?.username}</span>!
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
          <div className="flex items-start space-x-6">
            <div className="flex-shrink-0">
              <div className="h-24 w-24 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white text-4xl font-bold">
                {user?.username?.charAt(0).toUpperCase() || 'U'}
              </div>
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
                {user?.username || 'Guest User'}
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                Welcome to your dashboard! Here you can manage all your tasks and track your progress.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                  <p className="text-sm text-gray-500 dark:text-gray-400">User ID</p>
                  <p className="text-lg font-semibold text-gray-800 dark:text-white">
                    #{user?.id || 'Demo'}
                  </p>
                </div>
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                  <p className="text-sm text-gray-500 dark:text-gray-400">Account Created</p>
                  <p className="text-lg font-semibold text-gray-800 dark:text-white">
                    {formatDate(userData?.createdAt)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Card */}
        <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl shadow-lg p-6 text-white">
          <h3 className="text-xl font-bold mb-6">Quick Stats</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <span className="text-xl mr-3">📊</span>
                <div>
                  <span>Total Tasks</span>
                </div>
              </div>
              <span className="font-bold text-lg">{stats.totalTasks}</span>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <span className="text-xl mr-3">✅</span>
                <div>
                  <span>Completed</span>
                </div>
              </div>
              <span className="font-bold text-lg">{stats.completedTasks}</span>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <span className="text-xl mr-3">⏳</span>
                <div>
                  <span>Pending</span>
                </div>
              </div>
              <span className="font-bold text-lg">{stats.pendingTasks}</span>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <span className="text-xl mr-3">📈</span>
                <div>
                  <span>Completion Rate</span>
                </div>
              </div>
              <span className="font-bold text-lg">{stats.completionRate}%</span>
            </div>
          </div>
          <div className="mt-8 pt-6 border-t border-white/20">
            <div className="text-center">
              <p className="text-sm opacity-90">Keep up the good work!</p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid with Progress Bars */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Tasks Card */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
          <div className="flex items-center mb-4">
            <span className="text-2xl mr-3">📊</span>
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-white">Total Tasks</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">All tasks created</p>
            </div>
          </div>
          <p className="text-3xl font-bold text-gray-800 dark:text-white">{stats.totalTasks}</p>
        </div>

        {/* Completed Tasks Card */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
          <div className="flex items-center mb-4">
            <span className="text-2xl mr-3">✅</span>
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-white">Completed</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">Tasks marked as done</p>
            </div>
          </div>
          <p className="text-3xl font-bold text-gray-800 dark:text-white">{stats.completedTasks}</p>
          <div className="mt-2">
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div 
                className="bg-green-500 h-2 rounded-full" 
                style={{ width: `${stats.totalTasks > 0 ? (stats.completedTasks / stats.totalTasks) * 100 : 0}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Pending Tasks Card */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
          <div className="flex items-center mb-4">
            <span className="text-2xl mr-3">⏳</span>
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-white">Pending</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">Tasks to be completed</p>
            </div>
          </div>
          <p className="text-3xl font-bold text-gray-800 dark:text-white">{stats.pendingTasks}</p>
          <div className="mt-2">
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div 
                className="bg-yellow-500 h-2 rounded-full" 
                style={{ width: `${stats.totalTasks > 0 ? (stats.pendingTasks / stats.totalTasks) * 100 : 0}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Completion Rate Card */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
          <div className="flex items-center mb-4">
            <span className="text-2xl mr-3">📈</span>
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-white">Completion Rate</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">Tasks completed vs total</p>
            </div>
          </div>
          <p className="text-3xl font-bold text-gray-800 dark:text-white">{stats.completionRate}%</p>
          <div className="mt-2">
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div 
                className="bg-blue-500 h-2 rounded-full" 
                style={{ width: `${stats.completionRate}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity (Optional) */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4">Recent Activity</h3>
        <div className="space-y-3">
          {stats.completedTasks > 0 ? (
            <p className="text-gray-600 dark:text-gray-300">
              You've completed {stats.completedTasks} out of {stats.totalTasks} total tasks. 
              {stats.completionRate >= 70 ? " Great job!" : " Keep going!"}
            </p>
          ) : (
            <p className="text-gray-600 dark:text-gray-300">
              You have {stats.totalTasks} tasks in your list. Start by completing your first task!
            </p>
          )}
          
          <div className="flex items-center space-x-4">
            <div className="flex-1">
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Task Progress</p>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                <div 
                  className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full" 
                  style={{ width: `${stats.completionRate}%` }}
                ></div>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-medium text-gray-800 dark:text-white">{stats.completionRate}%</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;