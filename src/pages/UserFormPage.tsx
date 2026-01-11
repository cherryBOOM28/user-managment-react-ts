import { useEffect } from 'react'
import { useFieldArray, useForm } from 'react-hook-form'
import { useNavigate, useParams } from 'react-router-dom'
import type { User } from '../types'
import { useUsers } from '../context/UsersContext'

type FormValues = Omit<User, 'id' | 'createdAt'>

const UserFormPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { users, addUser, updateUser } = useUsers()

  const isEdit = Boolean(id)
  const userToEdit = users.find((u) => u.id === Number(id))

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      skills: [],
    },
  })

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'skills',
  })

  useEffect(() => {
    if (isEdit && userToEdit) {
      reset({
        firstName: userToEdit.firstName,
        lastName: userToEdit.lastName,
        email: userToEdit.email,
        skills: userToEdit.skills,
      })
    }
  }, [isEdit, userToEdit, reset])

  const onSubmit = (data: FormValues) => {
    if (isEdit && userToEdit) {
      updateUser({
        ...userToEdit,
        ...data,
      })
    } else {
      const newUser: User = {
        id: Date.now(),
        createdAt: new Date().toISOString(),
        ...data,
      }
      addUser(newUser)
    }
    navigate('/users')
  }

  return (
    <div className="max-w-xl mx-auto p-6">
      <div className="bg-gray-100/55 border border-gray-200 rounded-lg p-6 shadow-md">
        <h1 className="text-xl font-semibold mb-6">
          {isEdit ? 'Edit user' : 'Create user'}
        </h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm mb-1">First name</label>
            <input
              {...register('firstName', {
                required: 'First name is required',
              })}
              className={`w-full px-3 py-2 border rounded focus:outline-none focus:ring
      ${
        errors.firstName
          ? 'border-red-500 focus:ring-red-200'
          : 'focus:ring-blue-200'
      }`}
            />

            {errors.firstName && (
              <p className="mt-1 text-sm text-red-600">
                {errors.firstName.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm mb-1">Last name</label>
            <input
              {...register('lastName', {
                required: 'Last name is required',
              })}
              className={`w-full px-3 py-2 border rounded focus:outline-none focus:ring
      ${
        errors.lastName
          ? 'border-red-500 focus:ring-red-200'
          : 'focus:ring-blue-200'
      }`}
            />

            {errors.lastName && (
              <p className="mt-1 text-sm text-red-600">
                {errors.lastName.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm mb-1">Email</label>
            <input
              {...register('email', {
                required: 'Email is required',
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: 'Invalid email format',
                },
              })}
              className={`w-full px-3 py-2 border rounded focus:outline-none focus:ring
      ${
        errors.email
          ? 'border-red-500 focus:ring-red-200'
          : 'focus:ring-blue-200'
      }`}
            />
            {errors.email && (
              <p className="mt-1 text-sm text-red-600">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm mb-2">Skills</label>

            <div className="space-y-2">
              {fields.map((field, index) => (
                <div key={field.id} className="flex gap-2">
                  <input
                    {...register(`skills.${index}` as const)}
                    className="flex-1 px-3 py-2 border rounded"
                  />
                  <button
                    type="button"
                    onClick={() => remove(index)}
                    className="px-3 py-2 rounded bg-red-100 text-red-600 hover:bg-red-200"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => append('')}
              className="mt-3 px-4 py-2 rounded bg-gray-200 hover:bg-gray-300"
            >
              Add skill
            </button>
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <button
              type="button"
              onClick={() => navigate('/users')}
              className="px-4 py-2 rounded border hover:bg-gray-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default UserFormPage
