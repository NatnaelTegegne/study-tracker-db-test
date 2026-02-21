import { useEffect, useState } from 'react'
import { supabase } from './supabaseClient'
import './App.css'

function App() {
  const [sessions, setSessions] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchSessions()
  }, [])

  async function fetchSessions() {
    const { data, error } = await supabase
      .from('sessions')
      .select(` id,
    hours,
    tag,
    users!Session_user_id_fkey (
      fname,
      lname
    ),
    start,
    end
    `)
// console.log(JSON.stringify(data, null, 2))


    if (error) {
      console.error(error)
    } else {
      setSessions(data)
    }

    setLoading(false)
  }

  return (
    <div className="container">
      <h1>Smart Study Dashboard</h1>

      {loading && <p>Loading sessions...</p>}

      <div className="card-grid">
        {sessions.map((session) => (
          <div className="card" key={session.id}>
            <h3>
              {session.users?.fname || "Unknown"} {session.users?.lname || "Unkown"}
            </h3>
            <p><strong>Tag:</strong> {session.tag}</p>
            <p><strong>Hours:</strong> {session.hours}</p>
            <p><strong>Start:</strong> {session.start}</p>
            <p><strong>End:</strong> {session.end}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App