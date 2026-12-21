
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
    <div className="history-page">
      <div className="page-heading">
        <h1>Dhikr History</h1>
        <p>View and track your previous Dhikr activities.</p>
      </div>

      <div className="history-summary">
        <h3>Total Activities</h3>
        <h2>{historyRecords.length}</h2>
      </div>

      {historyRecords.length === 0 ? (
        <div className="history-empty">
          <h2>No History Yet</h2>
          <p>Your Dhikr activities will appear here when you start counting.</p>
        </div>
      ) : (
        <div className="history-list">
          {historyRecords.map((item) => (
            <div className="history-card" key={item.id}>
              <div className="history-card-header">
                <h2>{item.dhikr_name}</h2>
                <span className={`history-action ${item.action}`}>
                  {item.action}
                </span>
              </div>

              <p>
                <strong>Count after activity:</strong> {item.count_after}
              </p>

              <p>
                <strong>Date:</strong>{' '}
                {new Date(item.created_at).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default History
