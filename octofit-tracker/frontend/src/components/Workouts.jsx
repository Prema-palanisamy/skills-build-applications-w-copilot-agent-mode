import { useEffect, useState } from 'react'
import { fetchCollectionFromUrl } from '../utils/api'

function Workouts() {
  const [workouts, setWorkouts] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const codespaceEndpoint = `https://${import.meta.env.VITE_CODESPACE_NAME}-8000.app.github.dev/api/workouts/`
  const endpointUrl = import.meta.env.VITE_CODESPACE_NAME
    ? codespaceEndpoint
    : 'http://localhost:8000/api/workouts/'

  useEffect(() => {
    let active = true

    fetchCollectionFromUrl(endpointUrl)
      .then((data) => {
        if (active) {
          setWorkouts(data)
          setError('')
        }
      })
      .catch((fetchError) => {
        if (active) {
          setError(fetchError.message)
          setWorkouts([])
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
    return <p>Loading workouts…</p>
  }

  if (error) {
    return <div className="alert alert-danger">{error}</div>
  }

  if (!workouts.length) {
    return <p>No workouts available yet.</p>
  }

  return (
    <div className="table-responsive">
      <table className="table table-striped">
        <thead>
          <tr>
            <th>Title</th>
            <th>Intensity</th>
            <th>Scheduled For</th>
            <th>Completed</th>
          </tr>
        </thead>
        <tbody>
          {workouts.map((workout) => (
            <tr key={workout._id ?? workout.title}>
              <td>{workout.title ?? '-'}</td>
              <td>{workout.intensityLevel ?? '-'}</td>
              <td>{workout.scheduledFor ? new Date(workout.scheduledFor).toLocaleDateString() : '-'}</td>
              <td>{workout.completed ? 'Yes' : 'No'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Workouts
