// Simulação da API do Santander/Open Finance
export interface Transaction {
  id: string
  type: "deposit" | "withdrawal" | "transfer"
  amount: number
  date: Date
  description: string
  sender?: {
    name: string
    document: string // CPF parcial por privacidade
    bank: string
  }
}

export interface BankAccount {
  accountNumber: string
  balance: number
  transactions: Transaction[]
}

// Simula chamada à API bancária
export async function fetchTransactions(accountNumber: string): Promise<Transaction[]> {
  // Em produção, aqui seria a chamada real à API do Santander
  // usando OAuth2 e as credenciais do Open Finance

  // Simulação de delay de rede
  await new Promise((resolve) => setTimeout(resolve, 500))

  // Retorna transações mockadas
  return []
}

// Simula geração de novos depósitos aleatórios
export function generateRandomDeposit(): Transaction {
  const names = ["João Silva", "Maria Santos", "Pedro Oliveira", "Ana Costa", "Carlos Souza"]

  const randomName = names[Math.floor(Math.random() * names.length)]
  const randomAmount = Math.floor(Math.random() * 50000) + 1000 // R$ 10 a R$ 500

  return {
    id: `DEP-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    type: "deposit",
    amount: randomAmount / 100, // Converte centavos para reais
    date: new Date(),
    description: "Depósito em dinheiro",
    sender: {
      name: randomName,
      document: `***.***.${Math.floor(Math.random() * 900) + 100}-**`, // CPF parcial
      bank: "Banco Santander (Brasil) S.A.",
    },
  }
}
