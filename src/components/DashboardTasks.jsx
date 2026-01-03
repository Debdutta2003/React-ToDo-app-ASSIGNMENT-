import TaskList from './TaskList';

const DashboardTasks = () => {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Dashboard Tasks</h1>
        <p className="text-gray-600 dark:text-gray-300 mt-2">
          Manage all your tasks from the dashboard
        </p>
      </div>
      <TaskList />
    </div>
  );
};

export default DashboardTasks;