import { Link } from 'react-router-dom';
import api from '../api/axios';

const TaskItem = ({ task, onTaskUpdate }) => {
  const statusColor = task.status === 'Completed' 
    ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' 
    : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
const handleMarkComplete = async () => {
  if (task.status === 'Completed') return;
  
  try {
    await api.patch(`/tasks/${task.id}`, {
      status: 'Completed',
      completedAt: new Date().toISOString()
    });
    
    // Log activity with userId
    await api.post('/activities', {
      actionType: 'update',
      taskId: task.id,
      taskTitle: task.title,
      timestamp: new Date().toISOString(),
      description: `Task updated: ${task.title} marked as Completed`,
      userId: task.userId // Use task's userId
    });
    
    if (onTaskUpdate) {
      onTaskUpdate();
    }
  } catch (error) {
    console.error('Error marking task as complete:', error);
    alert('Failed to update task. Please try again.');
  }
};

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden border border-gray-200 dark:border-gray-700">
      <div className="p-5">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white truncate pr-2">
            {task.title}
          </h3>
          <span className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${statusColor}`}>
            {task.status}
          </span>
        </div>
        
        <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-2 text-sm">
          {task.description || 'No description provided'}
        </p>
        
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
          <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span>{formatDate(task.createdDate)}</span>
          </div>
          
          <div className="flex space-x-2">
            <button
              onClick={handleMarkComplete}
              disabled={task.status === 'Completed'}
              className={`px-3 py-1 rounded text-sm font-medium transition ${
                task.status === 'Completed'
                  ? 'bg-green-500 text-white cursor-default'
                  : 'bg-green-100 text-green-700 hover:bg-green-200 dark:bg-green-900 dark:text-green-200 dark:hover:bg-green-800'
              }`}
            >
              {task.status === 'Completed' ? '✓ Done' : 'Mark Done'}
            </button>
            
            <Link
              to={`/tasks/${task.id}`}
              className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded text-sm font-medium transition"
            >
              View
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskItem;