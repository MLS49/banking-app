'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'

const API_URL = 'https://v0-banking-system-backend-phi.vercel.app/api'

export default function TransactionsPage() {
  const queryClient = useQueryClient()
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    account_id: '',
    transaction_type: 'deposit',
    amount: '',
    description: '',
    recipient_account_id: ''
  })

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
      setFormData({ account_id: '', transaction_type: 'deposit', amount: '', description: '', recipient_account_id: '' })
    }
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    createMutation.mutate(formData)
  }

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
        <form onSubmit={handleSubmit} className="bg-gray-100 p-4 rounded mb-6">
          <div className="grid grid-cols-2 gap-4">
            <select
              value={formData.account_id}
              onChange={(e) => setFormData({...formData, account_id: e.target.value})}
              className="border p-2 rounded"
              required
            >
              <option value="">Select Account</option>
              {accountsData?.data?.accounts?.map((account: any) => (
                <option key={account.id} value={account.id}>
                  {account.account_number} - ${account.balance.toFixed(2)}
                </option>
              ))}
            </select>
            <select
              value={formData.transaction_type}
              onChange={(e) => setFormData({...formData, transaction_type: e.target.value})}
              className="border p-2 rounded"
              required
            >
              <option value="deposit">Deposit</option>
              <option value="withdrawal">Withdrawal</option>
              <option value="transfer">Transfer</option>
              <option value="payment">Payment</option>
            </select>
            <input
              type="number"
              step="0.01"
              placeholder="Amount"
              value={formData.amount}
              onChange={(e) => setFormData({...formData, amount: e.target.value})}
              className="border p-2 rounded"
              required
            />
            <input
              type="text"
              placeholder="Description"
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              className="border p-2 rounded"
              required
            />
            {formData.transaction_type === 'transfer' && (
              <select
                value={formData.recipient_account_id}
                onChange={(e) => setFormData({...formData, recipient_account_id: e.target.value})}
                className="border p-2 rounded col-span-2"
                required
              >
                <option value="">Select Recipient Account</option>
                {accountsData?.data?.accounts?.map((account: any) => (
                  <option key={account.id} value={account.id}>
                    {account.account_number}
                  </option>
                ))}
              </select>
            )}
          </div>
          <button type="submit" className="mt-4 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
            Create Transaction
          </button>
        </form>
      )}

      <div className="bg-white rounded shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-3 text-left text-gray-800">Type</th>
              <th className="p-3 text-left text-gray-800">Amount</th>
              <th className="p-3 text-left text-gray-800">Description</th>
              <th className="p-3 text-left text-gray-800">Reference</th>
              <th className="p-3 text-left text-gray-800">Status</th>
              <th className="p-3 text-left text-gray-800">Date</th>
            </tr>
          </thead>
          <tbody>
            {data?.data?.transactions?.map((transaction: any) => (
              <tr key={transaction.id} className="border-t">
                <td className="p-3 capitalize text-gray-900">{transaction.transaction_type}</td>
                <td className="p-3 text-gray-900">${transaction.amount.toFixed(2)}</td>
                <td className="p-3 text-gray-900">{transaction.description}</td>
                <td className="p-3 text-sm text-gray-900">{transaction.reference_number}</td>
                <td className="p-3 capitalize text-gray-900">{transaction.status}</td>
                <td className="p-3 text-sm text-gray-900">{new Date(transaction.created_at).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
