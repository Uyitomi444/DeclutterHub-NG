
import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { User } from '../types';
import { INITIAL_USERS } from '../constants';

// Helper functions for user storage
const getUsersFromStorage = (): User[] => {
  try {
    const users = localStorage.getItem('declutterUsers');
    // If users exist, parse them, otherwise seed with initial users
    return users ? JSON.parse(users) : INITIAL_USERS;
  } catch (error) {
    // On error, fall back to initial users
    return INITIAL_USERS;
  }
};

const saveUsersToStorage = (users: User[]) => {
  localStorage.setItem('declutterUsers', JSON.stringify(users));
};

// Seed storage on initial load if it's empty
if (!localStorage.getItem('declutterUsers')) {
  saveUsersToStorage(INITIAL_USERS);
}

interface RegistrationData {
    name: string;
    email: string;
    password: string; 
    state: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, pass: string) => boolean;
  logout: () => void;
  register: (userData: RegistrationData) => { success: boolean, message: string };
  updateUser: (updatedData: Partial<User>) => void;
  addStrike: () => void;
}

export const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  login: () => false,
  logout: () => {},
  register: () => ({ success: false, message: 'Registration not available.' }),
  updateUser: () => {},
  addStrike: () => {},
});

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for a logged-in user in localStorage on initial load
    try {
      const storedUser = localStorage.getItem('declutterUser');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error("Failed to parse user from localStorage", error);
      localStorage.removeItem('declutterUser');
    } finally {
      setLoading(false);
    }
  }, []);

  const login = (email: string, pass: string): boolean => {
    const users = getUsersFromStorage();
    const foundUser = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    
    // For this simulation, any password is fine if the user exists.
    if (foundUser) {
      setUser(foundUser);
      localStorage.setItem('declutterUser', JSON.stringify(foundUser));
      return true;
    }
    return false;
  };

  const register = (userData: RegistrationData): { success: boolean, message: string } => {
    const users = getUsersFromStorage();
    if (users.some(u => u.email.toLowerCase() === userData.email.toLowerCase())) {
        return { success: false, message: 'An account with this email already exists.' };
    }

    const newUser: User = {
        id: `user${users.length + 1}`,
        name: userData.name,
        email: userData.email,
        state: userData.state,
        role: 'user',
        status: 'Active',
        createdAt: new Date().toISOString().split('T')[0],
        profilePictureUrl: `https://i.pravatar.cc/150?u=user${users.length + 1}`,
        strikes: 0,
    };

    const updatedUsers = [...users, newUser];
    saveUsersToStorage(updatedUsers);
    return { success: true, message: 'Account created successfully!' };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('declutterUser');
  };

  const updateUser = (updatedData: Partial<User>) => {
    if (user) {
      const newUser = { ...user, ...updatedData };
      setUser(newUser);
      localStorage.setItem('declutterUser', JSON.stringify(newUser));
      
      const users = getUsersFromStorage();
      const userIndex = users.findIndex(u => u.id === user.id);
      if (userIndex !== -1) {
          users[userIndex] = newUser;
          saveUsersToStorage(users);
      }
    }
  };

  const addStrike = () => {
      if (user) {
          const currentStrikes = (user.strikes || 0) + 1;
          const newStatus = currentStrikes >= 5 ? 'Deactivated' : user.status;
          const updatedUser: User = { ...user, strikes: currentStrikes, status: newStatus };
          updateUser(updatedUser);
      }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, register, updateUser, addStrike }}>
      {children}
    </AuthContext.Provider>
  );
};
