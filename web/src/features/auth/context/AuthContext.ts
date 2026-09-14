// src/contexts/AuthContext - VERSÃO CORRIGIDA

import { useState, useEffect } from "react";
import { createContext, type Session } from "react-router-dom";
import { authApi } from "../api/authApi";
import type { UserPerfil } from "../api/types";

// 🔥 INTERFACE E CONTEXTO DEVEM VIR ANTES DO PROVIDER
interface AuthContextType {
  user: User | null;
  profile: UserProfile | null;
}

export const AuthContext = createContext<AuthContextType >(undefined);

