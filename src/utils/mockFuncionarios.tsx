import { NivelPermissao } from "./enums"

export const funcionariosMock = [
  {
    id: 1,
    nome: "Administrador Geral",
    telefone: "(11) 99999-1111",
    endereco: "Avenida Central, 1000",
    usuario: "admin",
    senha: "admin",
    nivelPermissao: NivelPermissao.ADMIN,
  },
  {
    id: 2,
    nome: "Engenheiro de Testes",
    telefone: "(11) 99999-2222",
    endereco: "Rua dos Hangáres, 200",
    usuario: "eng",
    senha: "eng",
    nivelPermissao: NivelPermissao.ENGENHEIRO,
  },
  {
    id: 3,
    nome: "Operador de Produção",
    telefone: "(11) 99999-3333",
    endereco: "Travessa do Aeroporto, 300",
    usuario: "op",
    senha: "op",
    nivelPermissao: NivelPermissao.OPERADOR,
  },
]
