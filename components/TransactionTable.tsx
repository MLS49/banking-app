'use client'

interface Transaction {
  id: string
  transaction_type: string
  amount: number
  description: string
  reference_number: string
  status: string
  created_at: string
}

interface TransactionTableProps {
  transactions: Transaction[]
}

export default function TransactionTable({ transactions }: TransactionTableProps) {
  return (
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
          {transactions?.map((transaction) => (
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
  )
}
