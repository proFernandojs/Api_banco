"use client"

import { useState, useEffect } from "react"
import type { Transaction } from "@/lib/bank-api"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { DepositReceipt } from "./deposit-receipt"

export function TransactionList() {
  const [transactions, setTransactions] = useState<Transaction[]>([])

  // Em produção, isso seria substituído por uma conexão WebSocket
  // ou Server-Sent Events para receber atualizações em tempo real
  useEffect(() => {
    // Simula recebimento de transações
    const interval = setInterval(() => {
      // Aqui você buscaria as transações reais
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  return (
    <Card>
      <CardHeader>
        <CardTitle>Depósitos Recentes</CardTitle>
        <CardDescription>Últimos depósitos detectados e impressos</CardDescription>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[600px] pr-4">
          {transactions.length === 0 ? (
            <div className="text-center text-muted-foreground py-8">
              Nenhum depósito detectado ainda.
              <br />
              Aguardando transações...
            </div>
          ) : (
            <div className="space-y-4">
              {transactions.map((transaction) => (
                <DepositReceipt key={transaction.id} transaction={transaction} />
              ))}
            </div>
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  )
}
