'use client'

import { useState } from 'react'

interface AccountFormProps {
  customers: any[]
  onSubmit: (data: any) => void
  onCancel: () => void
}

export default function AccountForm({ customers, onSubmit, onCancel }: AccountFormProps) {
  const [formData, setFormData] = useState({
    customer_id: '',
    account_type: 'checking',
    currency: 'USD'
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
    setFormData({ customer_id: '', account_type: 'checking', currency: 'USD' })
  }

  return (
    <form onSubmit={handleSubmit} className="bg-gray-800 p-4 rounded mb-6">
      <div className="grid grid-cols-3 gap-4">
        <select
          value={formData.customer_id}
          onChange={(e) => setFormData({...formData, customer_id: e.target.value})}
          className="border p-2 rounded"
          required
        >
          <option value="">Select Customer</option>
          {customers?.map((customer: any) => (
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
      <div className="mt-4 flex gap-2">
        <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
          Create Account
        </button>
        <button type="button" onClick={onCancel} className="bg-gray-800 text-white px-4 py-2 rounded hover:bg-gray-700">
          Cancel
        </button>
      </div>
    </form>
  )
}
