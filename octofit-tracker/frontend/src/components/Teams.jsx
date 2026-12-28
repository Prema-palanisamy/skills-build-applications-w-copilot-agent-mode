import { useEffect, useState } from 'react'
import { fetchCollectionFromUrl } from '../utils/api'

function Teams() {
  const [teams, setTeams] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const codespaceEndpoint = `https://${import.meta.env.VITE_CODESPACE_NAME}-8000.app.github.dev/api/teams/`
  const endpointUrl = import.meta.env.VITE_CODESPACE_NAME
    ? codespaceEndpoint
    : 'http://localhost:8000/api/teams/'

  useEffect(() => {
    let active = true

    fetchCollectionFromUrl(endpointUrl)
      .then((data) => {
        if (active) {
          setTeams(data)
          setError('')
        }
      })
      .catch((fetchError) => {
        if (active) {
          setError(fetchError.message)
          setTeams([])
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
  }, [endpointUrl])

  if (loading) {
    return <p>Loading teams…</p>
  }

  if (error) {
    return <div className="alert alert-danger">{error}</div>
  }

  if (!teams.length) {
    return <p>No teams available yet.</p>
  }

  return (
    <div className="table-responsive">
      <table className="table table-striped">
        <thead>
          <tr>
            <th>Name</th>
            <th>Description</th>
            <th>Member Count</th>
          </tr>
        </thead>
        <tbody>
          {teams.map((team) => (
            <tr key={team._id ?? team.name}>
              <td>{team.name ?? '-'}</td>
              <td>{team.description ?? '-'}</td>
              <td>{Array.isArray(team.members) ? team.members.length : 0}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Teams
