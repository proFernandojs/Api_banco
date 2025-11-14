"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { startMonitoring, stopMonitoring, simulateDeposit } from "@/app/actions"
import { useToast } from "@/hooks/use-toast"

interface MonitorControlProps {
  onStatusChange?: () => void
}

export function MonitorControl({ onStatusChange }: MonitorControlProps) {
  const [accountNumber, setAccountNumber] = useState("12345-6")
  const [isMonitoring, setIsMonitoring] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const { toast } = useToast()

  const handleStart = async () => {
    setIsLoading(true)
    try {
      const result = await startMonitoring(accountNumber)

      if (result.success) {
        setIsMonitoring(true)
        toast({
          title: "Monitoramento iniciado",
          description: "Sistema está monitorando depósitos em tempo real",
        })
        onStatusChange?.()
      } else {
        toast({
          title: "Erro",
          description: result.message,
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Erro",
        description: "Falha ao iniciar monitoramento",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleStop = async () => {
    setIsLoading(true)
    try {
      const result = await stopMonitoring()

      if (result.success) {
        setIsMonitoring(false)
        toast({
          title: "Monitoramento parado",
          description: "Sistema foi desativado",
        })
        onStatusChange?.()
      } else {
        toast({
          title: "Erro",
          description: result.message,
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Erro",
        description: "Falha ao parar monitoramento",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleSimulate = async () => {
    setIsLoading(true)
    try {
      const result = await simulateDeposit()

      if (result.success) {
        toast({
          title: "Depósito simulado",
          description: "Um novo depósito foi gerado e impresso",
        })
        onStatusChange?.()
      } else {
        toast({
          title: "Erro",
          description: result.message,
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Erro",
        description: "Falha ao simular depósito",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Controle do Monitor</CardTitle>
            <CardDescription>Configure e controle o monitoramento de depósitos</CardDescription>
          </div>
          <Badge variant={isMonitoring ? "default" : "secondary"}>{isMonitoring ? "Ativo" : "Inativo"}</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <label htmlFor="account" className="text-sm font-medium">
            Número da Conta
          </label>
          <Input
            id="account"
            value={accountNumber}
            onChange={(e) => setAccountNumber(e.target.value)}
            placeholder="12345-6"
            disabled={isMonitoring}
          />
        </div>

        <div className="flex gap-2">
          {!isMonitoring ? (
            <Button onClick={handleStart} disabled={isLoading || !accountNumber} className="flex-1">
              Iniciar Monitoramento
            </Button>
          ) : (
            <>
              <Button onClick={handleStop} disabled={isLoading} variant="destructive" className="flex-1">
                Parar Monitoramento
              </Button>
              <Button onClick={handleSimulate} disabled={isLoading} variant="secondary" className="flex-1">
                Simular Depósito
              </Button>
            </>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
