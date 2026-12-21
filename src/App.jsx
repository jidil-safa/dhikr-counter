
import './App.css'
import DhikrCounter from './DhikrCounter'
import Auth from './Auth'
import { useState, useEffect } from 'react'
import supabase from './supabaseClient'
import MyDhikr from './MyDhikr'
import History from './History'
import Settings from './Settings'

function Sidebar({ currentPage, setCurrentPage }) {
  return (
    <aside className="sidebar">
      <h2>Dhikr Counter</h2>

      <nav>
        <div
          className={`nav-item ${currentPage === 'Dashboard' ? 'active' : ''}`}
          onClick={() => setCurrentPage('Dashboard')}
        >
          <span>⌂</span>
          Dashboard
        </div>

        <div
          className={`nav-item ${currentPage === 'My Dhikr' ? 'active' : ''}`}
          onClick={() => setCurrentPage('My Dhikr')}
        >
          <span>☪</span>
          My Dhikr
        </div>

        <div
          className={`nav-item ${currentPage === 'History' ? 'active' : ''}`}
          onClick={() => setCurrentPage('History')}
        >
          <span>◷</span>
          History
        </div>

        <div
          className={`nav-item ${currentPage === 'Settings' ? 'active' : ''}`}
          onClick={() => {
            setCurrentPage('Settings')
          }}
        >
          <span>⚙</span>
          Settings
        </div>
      </nav>
    </aside>
  )
}

function App() {
  const [session, setSession] = useState(null)
  const [dhikrRecords, setDhikrRecords] = useState([])
  const [currentPage, setCurrentPage] = useState('Dashboard')

  // Dashboard statistics
  const totalDhikr = dhikrRecords.length

  const totalCounts = dhikrRecords.reduce(
    (total, record) => total + record.current_count,
    0
  )

  const completedTargets = dhikrRecords.filter(
    (record) => record.current_count >= record.target
  ).length

  // Increase Dhikr count
  async function handleCount(record) {
    const { data, error } = await supabase
      .from('dhikr_records')
      .update({
        current_count: record.current_count + 1,
        last_counted_at: new Date().toISOString(),
      })
      .eq('id', record.id)
      .eq('user_id', session.user.id)
      .select()
      .single()

    if (error) {
      alert(error.message)
    } else {
      setDhikrRecords((records) =>
        records.map((item) =>
          item.id === data.id ? data : item
        )
      )

      // Save count activity in History
      const { error: historyError } = await supabase
        .from('dhikr_history')
        .insert({
          user_id: session.user.id,
          dhikr_name: record.dhikr_name,
          action: 'count',
          count_after: data.current_count,
        })

      if (historyError) {
        alert('Count saved, but history could not be saved: ' + historyError.message)
      }
    }
  }

  // Reset Dhikr count
  async function handleReset(record) {
    const { data, error } = await supabase
      .from('dhikr_records')
      .update({
        current_count: 0,
        last_counted_at: null,
      })
      .eq('id', record.id)
      .eq('user_id', session.user.id)
      .select()
      .single()

    if (error) {
      alert(error.message)
    } else {
      setDhikrRecords((records) =>
        records.map((item) =>
          item.id === data.id ? data : item
        )
      )

      // Save reset activity in History
      const { error: historyError } = await supabase
        .from('dhikr_history')
        .insert({
          user_id: session.user.id,
          dhikr_name: record.dhikr_name,
          action: 'reset',
          count_after: 0,
        })

      if (historyError) {
        alert('Reset saved, but history could not be saved: ' + historyError.message)
      }
    }
  }

  // Add a new Dhikr
  async function handleAddDhikr(dhikrName, target) {
    if (!dhikrName.trim() || target <= 0) {
      alert('Please enter a Dhikr name and a valid target.')
      return
    }

    const { data, error } = await supabase
      .from('dhikr_records')
      .insert({
        dhikr_name: dhikrName.trim(),
        target: target,
        current_count: 0,
        user_id: session.user.id,
      })
      .select()
      .single()

    if (error) {
      alert(error.message)
    } else {
      setDhikrRecords((records) => [...records, data])
      alert('Dhikr added successfully!')
    }
  }

  // Edit an existing Dhikr
  async function handleEditDhikr(id, dhikrName, target) {
    const { data, error } = await supabase
      .from('dhikr_records')
      .update({
        dhikr_name: dhikrName,
        target: target,
      })
      .eq('id', id)
      .eq('user_id', session.user.id)
      .select()
      .single()

    if (error) {
      alert(error.message)
    } else {
      setDhikrRecords((records) =>
        records.map((item) =>
          item.id === data.id ? data : item
        )
      )

      alert('Dhikr updated successfully!')
    }
  }

  // Delete an existing Dhikr
  async function handleDeleteDhikr(id) {
    const { error } = await supabase
      .from('dhikr_records')
      .delete()
      .eq('id', id)
      .eq('user_id', session.user.id)

    if (error) {
      alert(error.message)
    } else {
      setDhikrRecords((records) =>
        records.filter((record) => record.id !== id)
      )

      alert('Dhikr deleted successfully!')
    }
  }

  // Get login session
  useEffect(() => {
    async function getSession() {
      const { data } = await supabase.auth.getSession()
      setSession(data.session)
    }

    getSession()

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      setSession(session)
    })

    return () => subscription.unsubscribe()
  }, [])

  // Fetch Dhikr records from Supabase
  useEffect(() => {
    async function fetchDhikrRecords() {
      if (!session) {
        setDhikrRecords([])
        return
      }

      const { data, error } = await supabase
        .from('dhikr_records')
        .select('*')
        .eq('user_id', session.user.id)

      if (error) {
        console.error('Error fetching Dhikr:', error.message)
      } else {
        setDhikrRecords(data)
      }
    }

    fetchDhikrRecords()
  }, [session])

  return (
    session ? (
      <div className="app">
        <Sidebar
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
        />

        <main className="main-content">
          {currentPage === 'Dashboard' && (
            <>
              <h1>Welcome back!</h1>

              <p className="welcome-text">
                Keep track of your daily Dhikr.
              </p>

              <div className="stats-container">
                <div className="stat-card">
                  <h3>Total Dhikr</h3>
                  <h2>{totalDhikr}</h2>
                </div>

                <div className="stat-card">
                  <h3>Total Counts</h3>
                  <h2>{totalCounts}</h2>
                </div>

                <div className="stat-card">
                  <h3>Completed Targets</h3>
                  <h2>{completedTargets}</h2>
                </div>
              </div>

              {dhikrRecords.map((record) => (
                <DhikrCounter
                  key={record.id}
                  record={record}
                  onCount={() => handleCount(record)}
                  onReset={() => handleReset(record)}
                />
              ))}
            </>
          )}

          {currentPage === 'My Dhikr' && (
            <MyDhikr
              records={dhikrRecords}
              onAdd={handleAddDhikr}
              onEdit={handleEditDhikr}
              onDelete={handleDeleteDhikr}
            />
          )}

          {currentPage === 'History' && (
            <History userId={session.user.id} />
          )}

          {currentPage === 'Settings' && (
            <Settings user={session.user} />
          )}

          <button
            className="logout-button"
            onClick={async () => {
              const { error } = await supabase.auth.signOut()

              if (error) {
                alert(error.message)
              }
            }}
          >
            Logout
          </button>
        </main>
      </div>
    ) : (
      <Auth />
    )
  )
}

export default App
