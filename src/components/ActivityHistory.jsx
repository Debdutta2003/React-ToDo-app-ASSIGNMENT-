import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext'; // Import useAuth
import api from '../api/axios';
import ActivityItem from './ActivityItem';

const ActivityHistory = () => {
  const { user } = useAuth(); // Get current user
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user) {
      fetchActivities();
    } else {
      setLoading(false);
      setActivities([]);
    }
  }, [user]);

  const fetchActivities = async () => {
    try {
      setLoading(true);
      
      if (!user) {
        setActivities([]);
        setLoading(false);
        return;
      }
      
      // Fetch all activities
      const response = await api.get('/activities');
      
      // Filter activities by userId
      // Demo user (id: 1) sees demo activities (userId: 1 or null)
      // Other users see only their own activities
      const userActivities = response.data.filter(activity => {
        // If activity has userId field
        if (activity.userId !== undefined) {
          if (user.id === 1) {
            // Demo user sees demo activities (userId: 1 or null)
            return activity.userId === 1 || activity.userId === null;
          } else {
            // Other users see only their activities
            return activity.userId === user.id;
          }
        }
        // If activity doesn't have userId, include it for demo user
        // (for backward compatibility with existing activities)
        return user.id === 1;
      });
      
      // Sort by timestamp, newest first
      const sortedActivities = userActivities.sort((a, b) => 
        new Date(b.timestamp) - new Date(a.timestamp)
      );
      
      setActivities(sortedActivities);
    } catch (err) {
      console.error('Error fetching activities:', err);
      setError('Failed to load activity history. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const clearActivities = async () => {
    if (!user) return;
    
    if (!window.confirm('Are you sure you want to clear all your activity history? This cannot be undone.')) {
      return;
    }

    try {
      // Get all activities
      const activitiesResponse = await api.get('/activities');
      
      // Filter current user's activities
      const userActivityIds = activitiesResponse.data
        .filter(activity => {
          if (activity.userId !== undefined) {
            if (user.id === 1) {
              return activity.userId === 1 || activity.userId === null;
            } else {
              return activity.userId === user.id;
            }
          }
          // For activities without userId, only demo user can delete them
          return user.id === 1;
        })
        .map(activity => activity.id);
      
      // Delete each of the user's activities
      for (const id of userActivityIds) {
        await api.delete(`/activities/${id}`);
      }
      
      setActivities([]);
    } catch (err) {
      console.error('Error clearing activities:', err);
      alert('Failed to clear activities. Please try again.');
    }
  };

  // Show login message if not authenticated
  if (!user) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="text-center py-12">
          <div className="max-w-md mx-auto">
            <svg className="w-24 h-24 text-gray-300 dark:text-gray-600 mx-auto mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">Please Log In</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              You need to be logged in to view your activity history.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px]">
        <div className="spinner w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full mb-4"></div>
        <p className="text-gray-600 dark:text-gray-300">Loading activity history...</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">Activity History</h1>
          <p className="text-gray-600 dark:text-gray-300">
            Track all your task-related activities and changes
          </p>
          <div className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            Logged in as: <span className="font-semibold">{user.username}</span>
          </div>
        </div>
        
        <div className="flex space-x-3">
          <button
            onClick={fetchActivities}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition flex items-center"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Refresh
          </button>
          
          {activities.length > 0 && (
            <button
              onClick={clearActivities}
              className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition flex items-center"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
              Clear My Activities
            </button>
          )}
        </div>
      </div>

      {error ? (
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-6">
          <div className="flex items-center">
            <svg className="w-6 h-6 text-red-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.998-.833-2.732 0L4.282 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
            <div>
              <h3 className="font-medium text-red-800 dark:text-red-200">Error</h3>
              <p className="text-red-700 dark:text-red-300 mt-1">{error}</p>
            </div>
          </div>
        </div>
      ) : activities.length === 0 ? (
        <div className="text-center py-12">
          <div className="max-w-md mx-auto">
            <svg className="w-24 h-24 text-gray-300 dark:text-gray-600 mx-auto mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">No activity history yet</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Your task activities will appear here once you start creating, updating, or deleting tasks.
            </p>
            <div className="space-y-3">
              <p className="text-sm text-gray-500 dark:text-gray-400">Try:</p>
              <ul className="text-sm text-gray-600 dark:text-gray-300 list-disc list-inside space-y-1">
                <li>Creating a new task</li>
                <li>Marking a task as completed</li>
                <li>Deleting a task</li>
              </ul>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between mb-6">
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Showing {activities.length} {activities.length === 1 ? 'activity' : 'activities'}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Latest activity first
            </div>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-200 dark:bg-gray-700"></div>
            
            {/* Activities */}
            <div className="space-y-8">
              {activities.map((activity, index) => (
                <ActivityItem 
                  key={activity.id} 
                  activity={activity} 
                  isLast={index === activities.length - 1}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ActivityHistory;