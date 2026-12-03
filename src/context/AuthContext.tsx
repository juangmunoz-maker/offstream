"use client";

/**
 * CONTEXTO DE SESIÓN (login simulado).
 * Un "Context" es estado GLOBAL: lo guarda un Provider arriba de toda la app y cualquier
 * componente lo lee con useAuth(), sin pasarlo de padre a hijo por props.
 * Guarda quién inició sesión y lo persiste en localStorage para que siga al recargar.
 */

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { STORAGE_KEYS } from "@/lib/constants";
import { readStorage, removeStorage, writeStorage } from "@/lib/storage";
import { useMounted } from "@/lib/useMounted";
import { loginAsRole } from "@/services/auth";
import type { Role, User } from "@/types";

// Lo que entrega useAuth() a los componentes.
interface AuthContextValue {
  user: User | null;
  isReady: boolean; // false hasta leer la sesión guardada
  login: (role: Role) => Promise<User>;
  logout: () => void;
}

// Se crea vacío (null); el Provider le pone el valor real.
const AuthContext = createContext<AuthContextValue | null>(null);

// El Provider envuelve la app (ver Providers.tsx) y guarda el estado.
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // Al montar (dependencias [] = solo una vez) leemos la sesión guardada.
    // isReady pasa a true: ya sabemos si hay sesión o no.
    // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage solo existe en el navegador
    setUser(readStorage<User | null>(STORAGE_KEYS.session, null));
    setIsReady(true);
  }, []);

  // login: pide el usuario al servicio, lo guarda en localStorage y en el estado.
  // useCallback mantiene la misma función entre renders (evita renders innecesarios).
  const login = useCallback(async (role: Role) => {
    const logged = await loginAsRole(role);
    writeStorage(STORAGE_KEYS.session, logged);
    setUser(logged);
    return logged;
  }, []);

  // logout: borra la sesión guardada y deja user en null.
  const logout = useCallback(() => {
    removeStorage(STORAGE_KEYS.session);
    setUser(null);
  }, []);

  // useMemo crea el objeto solo cuando cambia algo de la lista de dependencias.
  const value = useMemo(
    () => ({ user, isReady, login, logout }),
    [user, isReady, login, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// Hook para leer la sesión desde cualquier componente: const { user, login } = useAuth();
export function useAuth() {
  const ctx = useContext(AuthContext);
  const mounted = useMounted();
  if (!ctx) throw new Error("useAuth debe usarse dentro de <AuthProvider>");
  // Durante la hidratación se devuelve "sin sesión" para coincidir con el HTML del servidor.
  return mounted ? ctx : { ...ctx, user: null, isReady: false };
}