"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { getMonitorStatus } from "@/app/actions"

export function PrinterStatus() {
  const [status, setStatus] = useState({
    isMonitoring: false,
    printerConnected: false,
    transactionsProcessed: 0,
  })

  const refreshStatus = async () => {
    const newStatus = await getMonitorStatus()
    setStatus(newStatus)
  }

  useEffect(() => {
    refreshStatus()
    const interval = setInterval(refreshStatus, 2000)
    return () => clearInterval(interval)
  }, [])

  return (
    <Card>
      <CardHeader>
        <CardTitle>Status do Sistema</CardTitle>
        <CardDescription>Informações em tempo real do monitoramento</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium">Monitor</span>
          <Badge variant={status.isMonitoring ? "default" : "secondary"}>
            {status.isMonitoring ? "Ativo" : "Inativo"}
          </Badge>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm font-medium">Impressora</span>
          <Badge variant={status.printerConnected ? "default" : "destructive"}>
            {status.printerConnected ? "Conectada" : "Desconectada"}
          </Badge>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm font-medium">Depósitos Processados</span>
          <Badge variant="outline">{status.transactionsProcessed}</Badge>
        </div>
      </CardContent>
    </Card>
  )
}
