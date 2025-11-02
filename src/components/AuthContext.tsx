import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

interface Usuario {
  nome: string;
  usuario: string;
  senha: string;
  nivelPermissao: "ADMIN" | "ENGENHEIRO" | "OPERADOR";
}

interface AuthContextType {
  usuario: Usuario | null;
  login: (login: string, senha: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [usuario, setUsuario] = useState<Usuario | null>(null);

  useEffect(() => {
    const data = localStorage.getItem("usuarioLogado");
    if (data) setUsuario(JSON.parse(data));
  }, []);

  const login = (login: string, senha: string): boolean => {
    const funcionarios = JSON.parse(localStorage.getItem("funcionarios.json") || "[]");
    const encontrado = funcionarios.find(
      (f: Usuario) => f.usuario === login && f.senha === senha
    );

    if (encontrado) {
      setUsuario(encontrado);
      localStorage.setItem("usuarioLogado", JSON.stringify(encontrado));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUsuario(null);
    localStorage.removeItem("usuarioLogado");
  };

  return (
    <AuthContext.Provider value={{ usuario, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth deve ser usado dentro de AuthProvider");
  return ctx;
}
