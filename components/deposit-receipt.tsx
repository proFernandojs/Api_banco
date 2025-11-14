import type { Transaction } from "@/lib/bank-api"
import { Card } from "@/components/ui/card"

interface DepositReceiptProps {
  transaction: Transaction
}

export function DepositReceipt({ transaction }: DepositReceiptProps) {
  const date = transaction.date.toLocaleString("pt-BR", {
    dateStyle: "short",
    timeStyle: "medium",
  })

  const amount = transaction.amount.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  })

  return (
    <Card className="w-full max-w-sm bg-white text-black font-mono text-xs p-4 shadow-lg">
      <div className="space-y-2">
        <div className="text-center border-b-2 border-dashed border-black pb-2">
          <div className="font-bold text-sm">BANCO SANTANDER (BRASIL) S.A.</div>
        </div>

        <div className="text-center py-2">
          <div className="font-bold">COMPROVANTE DE DEPÓSITO</div>
        </div>

        <div className="space-y-1 text-[10px]">
          <div className="flex justify-between">
            <span>Data/Hora:</span>
            <span>{date}</span>
          </div>
          <div className="flex justify-between">
            <span>ID:</span>
            <span className="text-[8px]">{transaction.id}</span>
          </div>
        </div>

        <div className="border-t-2 border-b-2 border-dashed border-black py-3 my-2">
          <div className="text-center">
            <div className="text-[10px] text-gray-600">VALOR DEPOSITADO</div>
            <div className="text-2xl font-bold">{amount}</div>
          </div>
        </div>

        <div className="space-y-1 text-[10px]">
          <div className="font-bold">Depositante:</div>
          <div className="pl-2 space-y-0.5">
            <div>Nome: {transaction.sender?.name || "Não identificado"}</div>
            <div>CPF: {transaction.sender?.document || "N/A"}</div>
            <div>Banco: {transaction.sender?.bank || "N/A"}</div>
          </div>
        </div>

        <div className="text-[10px] pt-2">
          <div>Descrição: {transaction.description}</div>
        </div>

        <div className="text-center border-t-2 border-dashed border-black pt-2 mt-3">
          <div className="text-[9px] text-gray-500">Este documento não tem valor fiscal</div>
        </div>
      </div>
    </Card>
  )
}
