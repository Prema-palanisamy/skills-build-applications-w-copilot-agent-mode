import { useEffect, useState } from 'react'
import { fetchCollection } from '../utils/api'

function Users() {
  const [users, setUsers] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true

    fetchCollection('users')
      .then((data) => {
        if (active) {
          setUsers(data)
          setError('')
        }
      })
      .catch((fetchError) => {
        if (active) {
          setError(fetchError.message)
          setUsers([])
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false)
        }
      })

    return () => {
      active = false
    }
  }, [])

  if (loading) {
    return <p>Loading users…</p>
  }

  if (error) {
    return <div className="alert alert-danger">{error}</div>
  }

  if (!users.length) {
    return <p>No users available yet.</p>
  }

  return (
    <div className="table-responsive">
      <table className="table table-striped">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Fitness Level</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user._id ?? user.email}>
              <td>{user.name ?? '-'}</td>
              <td>{user.email ?? '-'}</td>
              <td>{user.profile?.fitnessLevel ?? '-'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Users
