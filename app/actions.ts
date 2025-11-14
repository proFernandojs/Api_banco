"use server"

import { ThermalPrinter } from "@/lib/thermal-printer"
import { DepositMonitor } from "@/lib/deposit-monitor"

// Em produção, estas instâncias seriam gerenciadas de forma mais robusta
// possivelmente usando um serviço separado ou worker
let monitor: DepositMonitor | null = null

export async function startMonitoring(accountNumber: string) {
  if (monitor) {
    return { success: false, message: "Monitor já está ativo" }
  }

  try {
    const printer = new ThermalPrinter({
      type: "usb", // ou 'network' com address/port
    })

    monitor = new DepositMonitor(accountNumber, printer)
    await monitor.start()

    return { success: true, message: "Monitoramento iniciado com sucesso" }
  } catch (error) {
    console.error("[v0] Erro ao iniciar monitoramento:", error)
    return { success: false, message: "Erro ao iniciar monitoramento" }
  }
}

export async function stopMonitoring() {
  if (!monitor) {
    return { success: false, message: "Monitor não está ativo" }
  }

  try {
    await monitor.stop()
    monitor = null
    return { success: true, message: "Monitoramento parado" }
  } catch (error) {
    console.error("[v0] Erro ao parar monitoramento:", error)
    return { success: false, message: "Erro ao parar monitoramento" }
  }
}

export async function simulateDeposit() {
  if (!monitor) {
    return { success: false, message: "Monitor não está ativo" }
  }

  try {
    await monitor.simulateDeposit()
    return { success: true, message: "Depósito simulado com sucesso" }
  } catch (error) {
    console.error("[v0] Erro ao simular depósito:", error)
    return { success: false, message: "Erro ao simular depósito" }
  }
}

export async function getMonitorStatus() {
  if (!monitor) {
    return {
      isMonitoring: false,
      printerConnected: false,
      transactionsProcessed: 0,
    }
  }

  return monitor.getStatus()
}
