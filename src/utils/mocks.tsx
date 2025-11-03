// src/utils/mocks.ts
import {
  TipoAeronave,
  TipoPeca,
  StatusPeca,
  StatusEtapa,
  TipoTeste,
  ResultadoTeste,
} from "./enums"

export interface Peca {
  id: number
  nome: string
  fornecedor: string
  tipo: TipoPeca
  status: StatusPeca
}

export interface Teste {
  id: number
  tipo: TipoTeste
  resultado: ResultadoTeste
  observacoes?: string
}

export interface Etapa {
  id: number
  nome: string
  prazo: Date
  descricao?: string
  status?: StatusEtapa
  funcionarios?: string[]
}

export interface Aeronave {
  id: number
  codigo: string
  modelo: string
  tipo: TipoAeronave
  capacidade?: number
  alcance?: number
  pecas?: Peca[]
  etapas?: Etapa[]
  testes?: Teste[]
}

// peças
export const pecasMock: Peca[] = [
  {
    id: 1,
    nome: "Turbina X1",
    fornecedor: "Rolls-Royce",
    tipo: TipoPeca.NACIONAL,
    status: StatusPeca.PRONTA,
  },
  {
    id: 2,
    nome: "Asa Composta A320",
    fornecedor: "Airbus Components",
    tipo: TipoPeca.IMPORTADA,
    status: StatusPeca.EM_TRANSPORTE,
  },
  {
    id: 3,
    nome: "Painel Digital Z",
    fornecedor: "Honeywell",
    tipo: TipoPeca.IMPORTADA,
    status: StatusPeca.EM_PRODUCAO,
  },
]

// testes
export const testesMock: Teste[] = [
  {
    id: 1,
    tipo: TipoTeste.ELETRICO,
    resultado: ResultadoTeste.APROVADO,
    observacoes: "Sem anomalias encontradas.",
  },
  {
    id: 2,
    tipo: TipoTeste.HIDRAULICO,
    resultado: ResultadoTeste.NAO_REALIZADO,
    observacoes: "Agendado para a próxima semana.",
  },
  {
    id: 3,
    tipo: TipoTeste.AERODINAMICO,
    resultado: ResultadoTeste.REPROVADO,
    observacoes: "Ajustes na empenagem necessários.",
  },
]

// etapas
export const etapasMock: Etapa[] = [
  {
    id: 1,
    nome: "Montagem Inicial",
    prazo: new Date(),
    descricao: "Acoplamento das principais estruturas",
    status: StatusEtapa.PENDENTE,
    funcionarios: [],
  },
  {
    id: 2,
    nome: "Revisão de Sistemas",
    prazo: new Date(),
    descricao: "Verificação de sistemas hidráulicos e elétricos",
    status: StatusEtapa.ANDAMENTO,
    funcionarios: [],
  },
  {
    id: 3,
    nome: "Teste de Voo",
    prazo: new Date(),
    descricao: "Avaliação de performance e estabilidade",
    status: StatusEtapa.CONCLUIDA,
    funcionarios: [],
  },
]

// aeronaves referenciando objetos peças, etapas e testes
export const aeronavesMock: Aeronave[] = [
  {
    id: 1,
    codigo: "AER-001",
    modelo: "A320 Neo",
    tipo: TipoAeronave.COMERCIAL,
    capacidade: 180,
    alcance: 6100,
    pecas: [pecasMock[0], pecasMock[1]],
    etapas: [etapasMock[0], etapasMock[1]],
    testes: [testesMock[0], testesMock[1]],
  },
  {
    id: 2,
    codigo: "AER-002",
    modelo: "B737 Max",
    tipo: TipoAeronave.COMERCIAL,
    capacidade: 210,
    alcance: 6500,
    pecas: [pecasMock[0], pecasMock[2]],
    etapas: [etapasMock[0], etapasMock[2]],
    testes: [testesMock[0], testesMock[2]],
  },
  {
    id: 3,
    codigo: "AER-003",
    modelo: "C-130 Hercules",
    tipo: TipoAeronave.MILITAR,
    capacidade: 92,
    alcance: 3800,
    pecas: [pecasMock[1], pecasMock[2]],
    etapas: [etapasMock[1], etapasMock[2]],
    testes: [testesMock[1], testesMock[2]],
  },
]
