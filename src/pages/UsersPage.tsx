import { useNavigate } from 'react-router-dom'
import { useUsers } from '../context/UsersContext'
import { useState, useEffect } from 'react'

const UsersPage = () => {
  const { users, deleteUser } = useUsers()
  const navigate = useNavigate()

  const pageSize = 5
  const [page, setPage] = useState(1)

  const totalPages = Math.ceil(users.length / pageSize)

  const paginatedUsers = users.slice((page - 1) * pageSize, page * pageSize)

  useEffect(() => {
    if (page > totalPages) {
      setPage(totalPages || 1)
    }
  }, [users.length, page, totalPages])

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold">Users</h1>

        <button
          onClick={() => navigate('/users/new')}
          className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 transition shadow-md"
        >
          Add user
        </button>
      </div>

      <div className="overflow-x-auto shadow-md rounded-md">
        <table className="w-full border border-gray-200 border-separate rounded-md overflow-hidden">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2 text-left text-sm font-medium">ID</th>
              <th className="px-4 py-2 text-left text-sm font-medium">
                First name
              </th>
              <th className="px-4 py-2 text-left text-sm font-medium">
                Last name
              </th>
              <th className="px-4 py-2 text-left text-sm font-medium">Email</th>
              <th className="px-4 py-2 text-left text-sm font-medium">
                Skills
              </th>
              <th className="px-4 py-2 text-left text-sm font-medium">
                Created at
              </th>
              <th className="px-4 py-2 text-left text-sm font-medium">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {paginatedUsers.map((user) => (
              <tr
                key={user.id}
                className="border-t hover:bg-gray-100 transition"
              >
                <td className="px-4 py-2 text-sm">{user.id}</td>
                <td className="px-4 py-2 text-sm">{user.firstName}</td>
                <td className="px-4 py-2 text-sm">{user.lastName}</td>
                <td className="px-4 py-2 text-sm">{user.email}</td>
                <td className="px-4 py-2 text-sm">
                  {user.skills.length ? user.skills.join(', ') : '—'}
                </td>
                <td className="px-4 py-2 text-sm">
                  {new Date(user.createdAt).toLocaleDateString()}
                </td>
                <td className="px-4 py-2 text-sm">
                  <div className="flex gap-2">
                    <button
                      onClick={() => navigate(`/users/${user.id}/edit`)}
                      className="px-3 py-1 rounded bg-gray-200 hover:bg-gray-300"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => deleteUser(user.id)}
                      className="px-3 py-1 rounded bg-red-500 text-white hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="flex justify-center gap-2 mt-6 mb-8">
          <button
            disabled={page === 1}
            onClick={() => setPage((p) => p - 1)}
            className="px-3 py-1 border rounded disabled:opacity-50"
          >
            Prev
          </button>

          <span className="px-2 py-1 text-sm">
            Page {page} of {totalPages}
          </span>

          <button
            disabled={page === totalPages}
            onClick={() => setPage((p) => p + 1)}
            className="px-3 py-1 border rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  )
}

export default UsersPage
