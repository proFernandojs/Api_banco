import { MonitorControl } from "@/components/monitor-control"
import { TransactionList } from "@/components/transaction-list"
import { PrinterStatus } from "@/components/printer-status"
import { Toaster } from "@/components/ui/toaster"

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-red-50 via-white to-red-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Sistema de Alertas de Depósito</h1>
          <p className="text-muted-foreground text-lg">
            Monitoramento em tempo real de depósitos bancários com impressão automática
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <MonitorControl />
            <TransactionList />
          </div>

          <div className="space-y-6">
            <PrinterStatus />

            <div className="bg-muted/50 rounded-lg p-6 space-y-4">
              <h3 className="font-semibold text-lg">Como Funciona</h3>
              <ol className="space-y-2 text-sm text-muted-foreground list-decimal list-inside">
                <li>Configure o número da conta bancária</li>
                <li>Inicie o monitoramento</li>
                <li>O sistema verifica novos depósitos a cada 5 segundos</li>
                <li>Quando detectado, imprime automaticamente o recibo</li>
                <li>Use "Simular Depósito" para testar o sistema</li>
              </ol>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
              <h4 className="font-semibold text-sm text-amber-900 mb-2">Nota Importante</h4>
              <p className="text-xs text-amber-800">Este é um protótipo demonstrativo. Em produção, você precisará:</p>
              <ul className="text-xs text-amber-800 list-disc list-inside mt-2 space-y-1">
                <li>Credenciais OAuth2 do Open Finance</li>
                <li>Autorização formal do titular da conta</li>
                <li>Impressora térmica física conectada</li>
                <li>Servidor dedicado para o monitoramento</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <Toaster />
    </main>
  )
}
