'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import TransactionForm from '@/components/TransactionForm'
import TransactionTable from '@/components/TransactionTable'

const API_URL = 'https://v0-banking-system-backend-phi.vercel.app/api'

export default function TransactionsPage() {
  const queryClient = useQueryClient()
  const [showForm, setShowForm] = useState(false)

  const { data, isLoading, error } = useQuery({
    queryKey: ['transactions'],
    queryFn: async () => {
      const res = await fetch(`${API_URL}/transactions`)
      if (!res.ok) throw new Error('Failed to fetch')
      return res.json()
    }
  })

  const { data: accountsData } = useQuery({
    queryKey: ['accounts'],
    queryFn: async () => {
      const res = await fetch(`${API_URL}/accounts`)
      if (!res.ok) throw new Error('Failed to fetch')
      return res.json()
    }
  })

  const createMutation = useMutation({
    mutationFn: async (newTransaction: any) => {
      const body: any = {
        account_id: newTransaction.account_id,
        transaction_type: newTransaction.transaction_type,
        amount: parseFloat(newTransaction.amount),
        description: newTransaction.description
      }
      if (newTransaction.transaction_type === 'transfer' && newTransaction.recipient_account_id) {
        body.recipient_account_id = newTransaction.recipient_account_id
      }
      const res = await fetch(`${API_URL}/transactions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      })
      if (!res.ok) throw new Error('Failed to create')
      return res.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['transactions'] })
      queryClient.invalidateQueries({ queryKey: ['accounts'] })
      setShowForm(false)
    }
  })

  if (isLoading) return <div className="text-center mt-8">Loading...</div>
  if (error) return <div className="text-center mt-8 text-red-600">Error loading transactions</div>

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Transactions</h1>
        <button 
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          {showForm ? 'Cancel' : 'New Transaction'}
        </button>
      </div>

      {showForm && (
        <TransactionForm 
          accounts={accountsData?.data?.accounts || []}
          onSubmit={(data) => createMutation.mutate(data)}
          onCancel={() => setShowForm(false)}
        />
      )}

      <TransactionTable transactions={data?.data?.transactions || []} />
    </div>
  )
}
