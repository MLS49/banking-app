'use client'

import { useState } from 'react'

interface TransactionFormProps {
  accounts: any[]
  onSubmit: (data: any) => void
  onCancel: () => void
}

export default function TransactionForm({ accounts, onSubmit, onCancel }: TransactionFormProps) {
  const [formData, setFormData] = useState({
    account_id: '',
    transaction_type: 'deposit',
    amount: '',
    description: '',
    recipient_account_id: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
    setFormData({ account_id: '', transaction_type: 'deposit', amount: '', description: '', recipient_account_id: '' })
  }

  return (
    <form onSubmit={handleSubmit} className="bg-gray-800 p-4 rounded mb-6">
      <div className="grid grid-cols-2 gap-4">
        <select
          value={formData.account_id}
          onChange={(e) => setFormData({...formData, account_id: e.target.value})}
          className="border p-2 rounded"
          required
        >
          <option value="">Select Account</option>
          {accounts?.map((account: any) => (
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
            {accounts?.map((account: any) => (
              <option key={account.id} value={account.id}>
                {account.account_number}
              </option>
            ))}
          </select>
        )}
      </div>
      <div className="mt-4 flex gap-2">
        <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
          Create Transaction
        </button>
        <button type="button" onClick={onCancel} className="bg-gray-800 text-white px-4 py-2 rounded hover:bg-gray-700">
          Cancel
        </button>
      </div>
    </form>
  )
}
