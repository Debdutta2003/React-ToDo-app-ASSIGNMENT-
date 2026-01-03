import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import TaskItem from './TaskItem';
import { useAuth } from '../context/AuthContext'; // Add this import

const TaskList = () => {
  const { user } = useAuth(); // Get current user
  const [tasks, setTasks] = useState([]);
  const [filteredTasks, setFilteredTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const searchInputRef = useRef(null);
  const [searchHelper, setSearchHelper] = useState('');

  useEffect(() => {
    fetchTasks();
  }, [user]); // Re-fetch when user changes

  useEffect(() => {
    filterTasks();
  }, [searchTerm, tasks]);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      
      // If user is logged in, fetch only their tasks
      if (user?.id) {
        const response = await api.get('/tasks');
        // Filter tasks by userId
        const userTasks = response.data.filter(task => 
          task.userId === user.id || task.userId === null // Include demo tasks if needed
        );
        setTasks(userTasks);
        setFilteredTasks(userTasks);
      } else {
        // For non-logged in users, show demo tasks only
        const response = await api.get('/tasks');
        const demoTasks = response.data.filter(task => 
          task.userId === null // Only show demo tasks
        );
        setTasks(demoTasks);
        setFilteredTasks(demoTasks);
      }
    } catch (err) {
      console.error('Error fetching tasks:', err);
      setError('Failed to fetch tasks. Please try again later.');
    } finally {
      setLoading(false);
    }
  }

  const filterTasks = () => {
    if (!searchTerm.trim()) {
      setFilteredTasks(tasks);
      setSearchHelper('');
      return;
    }

    if (searchTerm.length < 2) {
      setSearchHelper('Please enter at least 2 characters to search');
      setFilteredTasks(tasks);
      return;
    }

    setSearchHelper('');
    const term = searchTerm.toLowerCase().trim();
    
    const filtered = tasks.filter(task => 
      task.title.toLowerCase().includes(term) || 
      (task.description && task.description.toLowerCase().includes(term))
    );
    
    setFilteredTasks(filtered);
  };

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
  };

  const clearSearch = () => {
    setSearchTerm('');
    if (searchInputRef.current) {
      searchInputRef.current.focus();
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px]">
        <div className="spinner w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full mb-4"></div>
        <p className="text-gray-600 dark:text-gray-300">Loading tasks...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-md mx-auto mt-8">
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-red-800 dark:text-red-200">Error</h3>
              <p className="mt-2 text-sm text-red-700 dark:text-red-300">{error}</p>
              <button
                onClick={fetchTasks}
                className="mt-3 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-md text-sm font-medium transition"
              >
                Try Again
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const completedTasks = tasks.filter(task => task.status === 'Completed').length;
  const allCompleted = completedTasks === tasks.length && tasks.length > 0;

  return (
    <div>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">Daily Tasks</h1>
          <p className="text-gray-600 dark:text-gray-300">Track and manage your daily tasks</p>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="flex items-center space-x-1">
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span className="text-sm text-gray-600 dark:text-gray-300">Completed: {completedTasks}</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <span className="text-sm text-gray-600 dark:text-gray-300">Pending: {tasks.length - completedTasks}</span>
            </div>
          </div>
          
          <Link
            to="/add-task"
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md font-medium transition flex items-center"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
            </svg>
            Add Task
          </Link>
        </div>
      </div>

      {/* Search Bar */}
      <div className="mb-8">
        <div className="relative">
          <input
            ref={searchInputRef}
            type="text"
            value={searchTerm}
            onChange={handleSearch}
            placeholder="Search tasks by title or description..."
            className="w-full px-4 py-3 pl-12 pr-10 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition text-gray-800 dark:text-white"
          />
          <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          {searchTerm && (
            <button
              onClick={clearSearch}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>
        
        {searchHelper && (
          <p className="mt-2 text-sm text-yellow-600 dark:text-yellow-400">{searchHelper}</p>
        )}
        
        {searchTerm && filteredTasks.length === 0 && (
          <p className="mt-4 text-center text-gray-600 dark:text-gray-400">
            No tasks found for "{searchTerm}". Try different keywords.
          </p>
        )}
      </div>

      {allCompleted && tasks.length > 0 && (
        <div className="mb-6 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <svg className="h-6 w-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-lg font-semibold text-green-800 dark:text-green-200">
                🎉 All tasks completed!
              </h3>
              <p className="mt-1 text-green-700 dark:text-green-300">
                Great job! You've completed all your tasks for today.
              </p>
            </div>
          </div>
        </div>
      )}

      {filteredTasks.length === 0 && !searchTerm ? (
        <div className="text-center py-12">
          <div className="max-w-md mx-auto">
            <svg className="w-24 h-24 text-gray-300 dark:text-gray-600 mx-auto mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">No tasks available today.</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Start by adding your first task to get organized!
            </p>
            <Link
              to="/add-task"
              className="inline-flex items-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
              </svg>
              Create Your First Task
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTasks.map(task => (
            <TaskItem key={task.id} task={task} onTaskUpdate={fetchTasks} />
          ))}
        </div>
      )}
    </div>
  );
};

export default TaskList;