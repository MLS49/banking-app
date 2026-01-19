'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'

const API_URL = 'https://v0-banking-system-backend-phi.vercel.app/api'

export default function AccountsPage() {
  const queryClient = useQueryClient()
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    customer_id: '',
    account_type: 'checking',
    currency: 'USD'
  })

  const { data, isLoading, error } = useQuery({
    queryKey: ['accounts'],
    queryFn: async () => {
      const res = await fetch(`${API_URL}/accounts`)
      if (!res.ok) throw new Error('Failed to fetch')
      return res.json()
    }
  })

  const { data: customersData } = useQuery({
    queryKey: ['customers'],
    queryFn: async () => {
      const res = await fetch(`${API_URL}/customers`)
      if (!res.ok) throw new Error('Failed to fetch')
      return res.json()
    }
  })

  const createMutation = useMutation({
    mutationFn: async (newAccount: typeof formData) => {
      const res = await fetch(`${API_URL}/accounts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newAccount)
      })
      if (!res.ok) throw new Error('Failed to create')
      return res.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['accounts'] })
      setShowForm(false)
      setFormData({ customer_id: '', account_type: 'checking', currency: 'USD' })
    }
  })

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`${API_URL}/accounts/${id}`, { method: 'DELETE' })
      if (!res.ok) throw new Error('Failed to delete')
      return res.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['accounts'] })
    }
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    createMutation.mutate(formData)
  }

  if (isLoading) return <div className="text-center mt-8">Loading...</div>
  if (error) return <div className="text-center mt-8 text-red-600">Error loading accounts</div>

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Accounts</h1>
        <button 
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          {showForm ? 'Cancel' : 'Add Account'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-gray-100 p-4 rounded mb-6">
          <div className="grid grid-cols-3 gap-4">
            <select
              value={formData.customer_id}
              onChange={(e) => setFormData({...formData, customer_id: e.target.value})}
              className="border p-2 rounded"
              required
            >
              <option value="">Select Customer</option>
              {customersData?.data?.customers?.map((customer: any) => (
                <option key={customer.id} value={customer.id}>
                  {customer.first_name} {customer.last_name}
                </option>
              ))}
            </select>
            <select
              value={formData.account_type}
              onChange={(e) => setFormData({...formData, account_type: e.target.value})}
              className="border p-2 rounded"
              required
            >
              <option value="checking">Checking</option>
              <option value="savings">Savings</option>
              <option value="business">Business</option>
            </select>
            <input
              type="text"
              placeholder="Currency"
              value={formData.currency}
              onChange={(e) => setFormData({...formData, currency: e.target.value})}
              className="border p-2 rounded"
              required
            />
          </div>
          <button type="submit" className="mt-4 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
            Create Account
          </button>
        </form>
      )}

      <div className="bg-white rounded shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-3 text-left text-gray-800">Account Number</th>
              <th className="p-3 text-left text-gray-800">Type</th>
              <th className="p-3 text-left text-gray-800">Balance</th>
              <th className="p-3 text-left text-gray-800">Currency</th>
              <th className="p-3 text-left text-gray-800">Status</th>
              <th className="p-3 text-left text-gray-800">Actions</th>
            </tr>
          </thead>
          <tbody>
            {data?.data?.accounts?.map((account: any) => (
              <tr key={account.id} className="border-t">
                <td className="p-3 text-gray-900">{account.account_number}</td>
                <td className="p-3 capitalize text-gray-900">{account.account_type}</td>
                <td className="p-3 text-gray-900">${account.balance.toFixed(2)}</td>
                <td className="p-3 text-gray-900">{account.currency}</td>
                <td className="p-3 capitalize text-gray-900">{account.status}</td>
                <td className="p-3">
                  <button 
                    onClick={() => deleteMutation.mutate(account.id)}
                    className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
