import { createContext, useState, useContext, useEffect } from 'react';
import api from '../api/axios';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [redirectPath, setRedirectPath] = useState('/dashboard');

  useEffect(() => {
    // Check if user is logged in from localStorage
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (error) {
        console.error('Error parsing saved user:', error);
        localStorage.removeItem('user');
      }
    }
    setLoading(false);
  }, []);

  // Signup function
  const signup = async (username, password, email = '') => {
    try {
      // Check if username already exists
      const usersResponse = await api.get('/users');
      const existingUser = usersResponse.data.find(u => u.username === username);
      
      if (existingUser) {
        return { success: false, message: 'Username already exists' };
      }

      // Create new user
      const newUser = {
        username,
        password,
        email,
        createdAt: new Date().toISOString()
      };

      const response = await api.post('/users', newUser);
      
      // Auto login after signup
      const userData = {
        id: response.data.id,
        username: response.data.username,
        email: response.data.email,
        loginDate: new Date().toISOString()
      };
      
      setUser(userData);
      localStorage.setItem('user', JSON.stringify(userData));
      localStorage.setItem('loginDate', new Date().toISOString());
      
      return { success: true };
      
    } catch (error) {
      console.error('Signup error:', error);
      return { success: false, message: 'Signup failed. Please try again.' };
    }
  };

  // Login function (updated)
  const login = async (username, password) => {
    try {
      // Try to fetch from db.json
      const response = await api.get('/users');
      const users = response.data;
      const foundUser = users.find(u => 
        u.username === username && u.password === password
      );
      
      if (foundUser) {
        const userData = {
          id: foundUser.id,
          username: foundUser.username,
          email: foundUser.email || '',
          loginDate: new Date().toISOString()
        };
        
        setUser(userData);
        localStorage.setItem('user', JSON.stringify(userData));
        localStorage.setItem('loginDate', new Date().toISOString());
        
        return { success: true };
      }
      
      return { success: false, message: 'Invalid credentials' };
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, message: 'Login failed. Please try again.' };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('loginDate');
    window.location.href = '/login';
  };

  const saveRedirectPath = (path) => {
    setRedirectPath(path);
  };

  const clearRedirectPath = () => {
    setRedirectPath('/dashboard');
  };

  const value = {
    user,
    signup,
    login,
    logout,
    loading,
    redirectPath,
    saveRedirectPath,
    clearRedirectPath
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};