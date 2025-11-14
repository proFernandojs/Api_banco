// Sistema de monitoramento de depósitos
import { type Transaction, fetchTransactions, generateRandomDeposit } from "./bank-api"
import type { ThermalPrinter } from "./thermal-printer"

export type DepositCallback = (transaction: Transaction) => void

export class DepositMonitor {
  private accountNumber: string
  private printer: ThermalPrinter
  private isMonitoring = false
  private knownTransactionIds: Set<string> = new Set()
  private pollingInterval = 5000 // 5 segundos
  private intervalId?: NodeJS.Timeout
  private callbacks: DepositCallback[] = []

  constructor(accountNumber: string, printer: ThermalPrinter) {
    this.accountNumber = accountNumber
    this.printer = printer
  }

  onDeposit(callback: DepositCallback): void {
    this.callbacks.push(callback)
  }

  async start(): Promise<void> {
    if (this.isMonitoring) {
      console.log("[v0] Monitor já está ativo")
      return
    }

    console.log("[v0] Iniciando monitoramento de depósitos...")
    this.isMonitoring = true

    // Conecta à impressora
    await this.printer.connect()

    // Inicia o polling
    this.intervalId = setInterval(() => {
      this.checkForNewDeposits()
    }, this.pollingInterval)

    console.log("[v0] Monitoramento ativo!")
  }

  async stop(): Promise<void> {
    if (!this.isMonitoring) {
      return
    }

    console.log("[v0] Parando monitoramento...")
    this.isMonitoring = false

    if (this.intervalId) {
      clearInterval(this.intervalId)
      this.intervalId = undefined
    }

    await this.printer.disconnect()
    console.log("[v0] Monitoramento parado")
  }

  private async checkForNewDeposits(): Promise<void> {
    try {
      // Busca transações da API
      const transactions = await fetchTransactions(this.accountNumber)

      // Filtra apenas depósitos novos
      const newDeposits = transactions.filter((t) => t.type === "deposit" && !this.knownTransactionIds.has(t.id))

      // Processa cada novo depósito
      for (const deposit of newDeposits) {
        await this.processNewDeposit(deposit)
      }
    } catch (error) {
      console.error("[v0] Erro ao verificar depósitos:", error)
    }
  }

  private async processNewDeposit(deposit: Transaction): Promise<void> {
    console.log("[v0] Novo depósito detectado!", deposit)

    // Marca como processado
    this.knownTransactionIds.add(deposit.id)

    // Imprime o recibo
    try {
      await this.printer.printReceipt(deposit)
    } catch (error) {
      console.error("[v0] Erro ao imprimir recibo:", error)
    }

    // Notifica callbacks
    this.callbacks.forEach((callback) => {
      try {
        callback(deposit)
      } catch (error) {
        console.error("[v0] Erro no callback:", error)
      }
    })
  }

  // Método para simular um depósito (apenas para demonstração)
  async simulateDeposit(): Promise<void> {
    const deposit = generateRandomDeposit()
    await this.processNewDeposit(deposit)
  }

  getStatus(): {
    isMonitoring: boolean
    printerConnected: boolean
    transactionsProcessed: number
  } {
    return {
      isMonitoring: this.isMonitoring,
      printerConnected: this.printer.isConnected(),
      transactionsProcessed: this.knownTransactionIds.size,
    }
  }
}
