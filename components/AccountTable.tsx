'use client'

interface Account {
  id: string
  account_number: string
  account_type: string
  balance: number
  currency: string
  status: string
}

interface AccountTableProps {
  accounts: Account[]
  onDelete: (id: string) => void
}

export default function AccountTable({ accounts, onDelete }: AccountTableProps) {
  return (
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
          {accounts?.map((account) => (
            <tr key={account.id} className="border-t">
              <td className="p-3 text-gray-900">{account.account_number}</td>
              <td className="p-3 capitalize text-gray-900">{account.account_type}</td>
              <td className="p-3 text-gray-900">${account.balance.toFixed(2)}</td>
              <td className="p-3 text-gray-900">{account.currency}</td>
              <td className="p-3 capitalize text-gray-900">{account.status}</td>
              <td className="p-3">
                <button 
                  onClick={() => onDelete(account.id)}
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
  )
}
