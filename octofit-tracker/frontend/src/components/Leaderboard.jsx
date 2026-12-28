import { useEffect, useState } from 'react'
import { fetchCollection } from '../utils/api'

function Leaderboard() {
  const [leaders, setLeaders] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true

    fetchCollection('leaderboard')
      .then((data) => {
        if (active) {
          setLeaders(data)
          setError('')
        }
      })
      .catch((fetchError) => {
        if (active) {
          setError(fetchError.message)
          setLeaders([])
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
    return <p>Loading leaderboard…</p>
  }

  if (error) {
    return <div className="alert alert-danger">{error}</div>
  }

  if (!leaders.length) {
    return <p>No leaderboard data available yet.</p>
  }

  return (
    <div className="table-responsive">
      <table className="table table-striped">
        <thead>
          <tr>
            <th>Rank</th>
            <th>Name</th>
            <th>Points</th>
            <th>Activities</th>
          </tr>
        </thead>
        <tbody>
          {leaders.map((entry, index) => (
            <tr key={entry.userId ?? `${entry.name}-${index + 1}`}>
              <td>{index + 1}</td>
              <td>{entry.name ?? '-'}</td>
              <td>{entry.totalPoints ?? 0}</td>
              <td>{entry.totalActivities ?? 0}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Leaderboard
