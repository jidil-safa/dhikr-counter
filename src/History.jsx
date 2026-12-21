
import { useState, useEffect } from 'react'
import supabase from './supabaseClient'

function History({ userId }) {
  const [historyRecords, setHistoryRecords] = useState([])

  useEffect(() => {
    async function fetchHistory() {
      if (!userId) return

      const { data, error } = await supabase
        .from('dhikr_history')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })

      if (error) {
        alert(error.message)
      } else {
        setHistoryRecords(data ?? [])
      }
    }

    fetchHistory()
  }, [userId])

  return (
    <div>
      <h1>Dhikr History</h1>
      <p>View your previous Dhikr activities.</p>

      {historyRecords.length === 0 ? (
        <p>No history available yet.</p>
      ) : (
        <div className="dhikr-list">
          {historyRecords.map((item) => (
            <div className="dhikr-counter-card" key={item.id}>
              <h2>{item.dhikr_name}</h2>

              <p>Activity: {item.action}</p>

              <p>Count after activity: {item.count_after}</p>

              <p>
                Date: {new Date(item.created_at).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default History
