import { createContext, useContext, useEffect, useState } from 'react'
import { fetchUsers } from '../api/usersAPI'
import type { User } from '../types'
import type { ReactNode } from 'react'

interface UsersContextValue {
  users: User[]
  addUser: (user: User) => void
  updateUser: (user: User) => void
  deleteUser: (id: number) => void
}

const UsersContext = createContext<UsersContextValue | null>(null)

export const UsersProvider = ({ children }: { children: ReactNode }) => {
  const [users, setUsers] = useState<User[]>([])

  useEffect(() => {
    fetchUsers().then(setUsers)
  }, [])

  const addUser = (user: User) => {
    setUsers((prev) => [...prev, user])
  }

  const updateUser = (updateUser: User) => {
    setUsers((prev) =>
      prev.map((user) => (user.id === updateUser.id ? updateUser : user))
    )
  }

  const deleteUser = (id: number) => {
    setUsers((prev) => prev.filter((user) => user.id !== id))
  }

  return (
    <UsersContext.Provider value={{ users, addUser, updateUser, deleteUser }}>
      {children}
    </UsersContext.Provider>
  )
}

export const useUsers = () => {
    const context = useContext(UsersContext)
    if(!context) {
        throw new Error('useUsers must be used inside UsersProvider')
    }
    return context
}
