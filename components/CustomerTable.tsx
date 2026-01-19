'use client'

interface Customer {
  id: string
  first_name: string
  last_name: string
  email: string
  phone: string
  address: string
}

interface CustomerTableProps {
  customers: Customer[]
  onDelete: (id: string) => void
}

export default function CustomerTable({ customers, onDelete }: CustomerTableProps) {
  return (
    <div className="bg-white rounded shadow overflow-hidden">
      <table className="w-full">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-3 text-left text-gray-800">Name</th>
            <th className="p-3 text-left text-gray-800">Email</th>
            <th className="p-3 text-left text-gray-800">Phone</th>
            <th className="p-3 text-left text-gray-800">Address</th>
            <th className="p-3 text-left text-gray-800">Actions</th>
          </tr>
        </thead>
        <tbody>
          {customers?.map((customer) => (
            <tr key={customer.id} className="border-t">
              <td className="p-3 text-gray-900">{customer.first_name} {customer.last_name}</td>
              <td className="p-3 text-gray-900">{customer.email}</td>
              <td className="p-3 text-gray-900">{customer.phone}</td>
              <td className="p-3 text-gray-900">{customer.address}</td>
              <td className="p-3">
                <button 
                  onClick={() => onDelete(customer.id)}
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
