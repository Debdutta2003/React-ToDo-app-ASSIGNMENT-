const ActivityItem = ({ activity, isLast }) => {
  const getActionIcon = (actionType) => {
    switch (actionType) {
      case 'add':
        return {
          icon: '➕',
          color: 'bg-green-100 dark:bg-green-900',
          textColor: 'text-green-800 dark:text-green-200',
          borderColor: 'border-green-300 dark:border-green-700'
        };
      case 'update':
        return {
          icon: '✏️',
          color: 'bg-blue-100 dark:bg-blue-900',
          textColor: 'text-blue-800 dark:text-blue-200',
          borderColor: 'border-blue-300 dark:border-blue-700'
        };
      case 'delete':
        return {
          icon: '🗑️',
          color: 'bg-red-100 dark:bg-red-900',
          textColor: 'text-red-800 dark:text-red-200',
          borderColor: 'border-red-300 dark:border-red-700'
        };
      default:
        return {
          icon: '📝',
          color: 'bg-gray-100 dark:bg-gray-900',
          textColor: 'text-gray-800 dark:text-gray-200',
          borderColor: 'border-gray-300 dark:border-gray-700'
        };
    }
  };

  const getActionText = (actionType) => {
    switch (actionType) {
      case 'add':
        return 'Task Added';
      case 'update':
        return 'Task Updated';
      case 'delete':
        return 'Task Deleted';
      default:
        return 'Activity';
    }
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));
    
    if (diffInHours < 1) {
      return 'Just now';
    } else if (diffInHours < 24) {
      return `${diffInHours} hour${diffInHours > 1 ? 's' : ''} ago`;
    } else if (diffInHours < 48) {
      return 'Yesterday';
    } else {
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    }
  };

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const action = getActionIcon(activity.actionType);

  return (
    <div className="relative">
      {/* Timeline dot */}
      <div className={`absolute left-8 transform -translate-x-1/2 z-10 ${
        action.color
      } rounded-full border-4 ${action.borderColor} w-8 h-8 flex items-center justify-center`}>
        <span className="text-sm">{action.icon}</span>
      </div>

      {/* Content */}
      <div className="ml-16">
        <div className={`bg-white dark:bg-gray-800 rounded-xl shadow-md p-5 border-l-4 ${action.borderColor} hover:shadow-lg transition-shadow`}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-3">
            <div className="flex items-center mb-2 sm:mb-0">
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${action.color} ${action.textColor}`}>
                {getActionText(activity.actionType)}
              </span>
              <span className="ml-3 text-sm text-gray-500 dark:text-gray-400">
                {formatTime(activity.timestamp)}
              </span>
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              {formatDate(activity.timestamp)}
            </div>
          </div>
          
          <div className="mb-4">
            <h3 className="font-medium text-gray-800 dark:text-white mb-1">
              {activity.taskTitle || `Task #${activity.taskId}`}
            </h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              {activity.description}
            </p>
          </div>
          
          <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-700">
            <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              <span>Task ID: {activity.taskId}</span>
            </div>
            <div className="text-xs text-gray-400 dark:text-gray-500">
              Activity ID: {activity.id}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActivityItem;