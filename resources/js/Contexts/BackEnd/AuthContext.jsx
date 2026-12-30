"use client";

import { useForm } from "@inertiajs/react";
import React, { createContext, useState, useContext, useEffect } from "react";
import { useTheme } from "@/Contexts/BackEnd/ThemeContext";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const { post } = useForm({});

  const logout = () => {
    post(route('logout'), {
        onFinish: () => {
        },
    });
  }

  return (
    <AuthContext.Provider value={{ logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within a AuthProvider");
  }
  return context;
};
