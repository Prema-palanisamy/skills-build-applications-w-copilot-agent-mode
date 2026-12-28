import { useEffect, useState } from 'react'
import { fetchCollectionFromUrl } from '../utils/api'

function Activities() {
  const [activities, setActivities] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const codespaceEndpoint = `https://${import.meta.env.VITE_CODESPACE_NAME}-8000.app.github.dev/api/activities/`
  const endpointUrl = import.meta.env.VITE_CODESPACE_NAME
    ? codespaceEndpoint
    : 'http://localhost:8000/api/activities/'

  useEffect(() => {
    let active = true

    fetchCollectionFromUrl(endpointUrl)
      .then((data) => {
        if (active) {
          setActivities(data)
          setError('')
        }
      })
      .catch((fetchError) => {
        if (active) {
          setError(fetchError.message)
          setActivities([])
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
    return <p>Loading activities…</p>
  }

  if (error) {
    return <div className="alert alert-danger">{error}</div>
  }

  if (!activities.length) {
    return <p>No activities available yet.</p>
  }

  return (
    <div className="table-responsive">
      <table className="table table-striped">
        <thead>
          <tr>
            <th>Type</th>
            <th>Duration (min)</th>
            <th>Calories</th>
            <th>Points</th>
          </tr>
        </thead>
        <tbody>
          {activities.map((activity) => (
            <tr key={activity._id ?? `${activity.type}-${activity.performedAt}`}>
              <td>{activity.type ?? '-'}</td>
              <td>{activity.durationMinutes ?? '-'}</td>
              <td>{activity.caloriesBurned ?? '-'}</td>
              <td>{activity.points ?? '-'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Activities
