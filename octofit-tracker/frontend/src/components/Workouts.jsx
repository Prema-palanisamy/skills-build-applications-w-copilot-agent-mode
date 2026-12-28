import { useEffect, useState } from 'react'
import { fetchCollection } from '../utils/api'

function Workouts() {
  const [workouts, setWorkouts] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true

    fetchCollection('workouts')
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
  }, [])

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
