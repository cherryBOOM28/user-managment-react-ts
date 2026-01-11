import axios from 'axios'
import type { User } from '../types'

const BASE_URL = 'https://dummyjson.com/users'

export const fetchUsers = async (): Promise<User[]> => {
  const { data } = await axios.get(BASE_URL)
  return data.users.map(
    (u: any): User => ({
      id: u.id,
      firstName: u.firstName,
      lastName: u.lastName,
      email: u.email,
      skills: [],
      createdAt: new Date().toISOString(),
    })
  )
}

export const fetchUserById = async (id: number): Promise<User | undefined> => {
  try {
    const { data: u } = await axios.get(`${BASE_URL}/${id}`)
    return {
      id: u.id,
      firstName: u.firstName,
      lastName: u.lastName,
      email: u.email,
      skills: [],
      createdAt: new Date().toISOString(),
    }
  } catch {
    return undefined
  }
}

export const createUser = async (
  user: Omit<User, 'id' | 'createdAt'>
): Promise<User> => {
  const { data: u } = await axios.post(`${BASE_URL}/add`, user)
  return {
    id: u.id,
    firstName: u.firstName,
    lastName: u.lastName,
    email: u.email,
    skills: [],
    createdAt: new Date().toISOString(),
  }
}

export const updateUser = async (
  id: number,
  user: Partial<User>
): Promise<User | undefined> => {
  try {
    const { data: u } = await axios.put(`${BASE_URL}/${id}`, user)
    return {
      id: u.id,
      firstName: u.firstName,
      lastName: u.lastName,
      email: u.email,
      skills: [],
      createdAt: new Date().toISOString(),
    }
  } catch {
    return undefined
  }
}

export const deleteUser = async (id: number): Promise<void> => {
  await axios.delete(`${BASE_URL}/${id}`)
}
