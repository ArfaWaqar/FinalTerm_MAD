import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load user from storage when app opens
  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const storedUser = await AsyncStorage.getItem('user');

      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }

    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  // LOGIN
  const login = async (email, password) => {

    const userData = {
      email,
      role: email === 'admin@gmail.com' ? 'admin' : 'user'
    };

    await AsyncStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
  };

  // LOGOUT
  const logout = async () => {
    await AsyncStorage.removeItem('user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{
      user,
      setUser,
      login,
      logout,
      loading
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;