import { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Add this import
import api from '../api/axios';
import { useAuth } from '../context/AuthContext'; // Add this if you're using user context

const AddTask = () => {
  const navigate = useNavigate();
  const { user } = useAuth(); // Get current user (if using authentication)
  
  const [formData, setFormData] = useState({
    title: '',
    description: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const validateForm = () => {
    const newErrors = {};
    
    // Title validation
    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    } else if (formData.title.trim().length < 3) {
      newErrors.title = 'Title must be at least 3 characters';
    } else if (formData.title.trim().length > 100) {
      newErrors.title = 'Title must be less than 100 characters';
    }
    
    // Description validation (optional)
    if (formData.description && formData.description.length > 500) {
      newErrors.description = 'Description must be less than 500 characters';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
    if (submitError) {
      setSubmitError('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      const taskData = {
        title: formData.title.trim(),
        description: formData.description.trim() || '',
        status: 'Pending',
        createdDate: new Date().toISOString(),
        userId: user?.id || null // Add userId if you're implementing user-specific tasks
      };
      
      const response = await api.post('/tasks', taskData);
      
      // Log activity (if you have activity logging)
      try {
        await api.post('/activities', {
          actionType: 'add',
          taskId: response.data.id,
          taskTitle: taskData.title,
          timestamp: new Date().toISOString(),
          description: `Task created: ${taskData.title}`,
          userId: user?.id || null
        });
      } catch (activityError) {
        console.error('Error logging activity:', activityError);
        // Don't fail the task creation if activity logging fails
      }
      
      // Show success message
      alert('Task added successfully!');
      
      // Reset form
      setFormData({
        title: '',
        description: ''
      });
      
      // Redirect to tasks list
      navigate('/tasks');
      
    } catch (error) {
      console.error('Error adding task:', error);
      setSubmitError('Failed to add task. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const isFormValid = formData.title.trim().length >= 3 && 
                     formData.title.trim().length <= 100 &&
                     (!formData.description || formData.description.length <= 500);

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">Add New Task</h1>
        <p className="text-gray-600 dark:text-gray-300">Create a new task to track your progress</p>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 md:p-8">
        {submitError && (
          <div className="mb-6 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
            <div className="flex items-center">
              <svg className="w-5 h-5 text-red-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-red-800 dark:text-red-200">{submitError}</span>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <label htmlFor="title" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Task Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter task title (e.g., Complete React Assignment)"
              className={`w-full px-4 py-3 rounded-lg border ${
                errors.title 
                  ? 'border-red-300 focus:border-red-500 focus:ring-red-500' 
                  : 'border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-blue-500'
              } bg-white dark:bg-gray-700 text-gray-800 dark:text-white outline-none transition`}
              maxLength={100}
            />
            {errors.title && (
              <p className="mt-2 text-sm text-red-600 dark:text-red-400">{errors.title}</p>
            )}
            <div className="mt-1 text-xs text-gray-500 dark:text-gray-400 flex justify-between">
              <span>Required field</span>
              <span>{formData.title.length}/100</span>
            </div>
          </div>

          <div className="mb-8">
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Description <span className="text-gray-500 text-sm">(Optional)</span>
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Add details about the task (optional)"
              rows={4}
              className={`w-full px-4 py-3 rounded-lg border ${
                errors.description 
                  ? 'border-red-300 focus:border-red-500 focus:ring-red-500' 
                  : 'border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-blue-500'
              } bg-white dark:bg-gray-700 text-gray-800 dark:text-white outline-none transition resize-none`}
              maxLength={500}
            />
            {errors.description && (
              <p className="mt-2 text-sm text-red-600 dark:text-red-400">{errors.description}</p>
            )}
            <div className="mt-1 text-xs text-gray-500 dark:text-gray-400 text-right">
              {formData.description.length}/500
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-gray-200 dark:border-gray-700">
            <button
              type="submit"
              disabled={!isFormValid || isSubmitting}
              className={`flex-1 px-6 py-3 rounded-lg font-medium transition ${
                isFormValid && !isSubmitting
                  ? 'bg-blue-600 hover:bg-blue-700 text-white'
                  : 'bg-gray-300 dark:bg-gray-700 text-gray-500 dark:text-gray-400 cursor-not-allowed'
              }`}
            >
              {isSubmitting ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Adding Task...
                </span>
              ) : (
                'Add Task'
              )}
            </button>
            
            <button
              type="button"
              onClick={() => navigate('/tasks')}
              className="flex-1 px-6 py-3 rounded-lg font-medium bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 transition"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>

      <div className="mt-8 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
        <div className="flex items-start">
          <svg className="w-6 h-6 text-blue-500 mr-3 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div>
            <h3 className="font-medium text-blue-800 dark:text-blue-200 mb-1">Tips for effective tasks:</h3>
            <ul className="text-sm text-blue-700 dark:text-blue-300 list-disc list-inside space-y-1">
              <li>Be specific with your task titles</li>
              <li>Break large tasks into smaller, manageable ones</li>
              <li>Add detailed descriptions for complex tasks</li>
              <li>Set realistic deadlines for completion</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddTask;