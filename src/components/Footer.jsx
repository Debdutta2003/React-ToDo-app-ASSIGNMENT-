const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-6 mt-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <h3 className="text-xl font-bold mb-2">Daily Task Tracker</h3>
            <p className="text-gray-400">Stay organized and productive</p>
          </div>
          
          <div className="text-center md:text-right">
            <p className="text-gray-400">
              &copy; {new Date().getFullYear()} React To-Do List App. All rights reserved.
            </p>
            <div className="flex space-x-4 mt-2 justify-center md:justify-end">
              <a href="/terms" className="text-gray-400 hover:text-white text-sm">Terms</a>
              <a href="/privacy" className="text-gray-400 hover:text-white text-sm">Privacy</a>
              <a href="/login" className="text-gray-400 hover:text-white text-sm">Login</a>
              <a href="/signup" className="text-gray-400 hover:text-white text-sm">Sign Up</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

