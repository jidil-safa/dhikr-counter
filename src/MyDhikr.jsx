
import { useState } from 'react'

function MyDhikr({ records, onAdd, onEdit, onDelete }) {
  const [dhikrName, setDhikrName] = useState('')
  const [target, setTarget] = useState('')

  const [editingId, setEditingId] = useState(null)
  const [editName, setEditName] = useState('')
  const [editTarget, setEditTarget] = useState('')

  // Add a new Dhikr
  function handleSubmit(e) {
    e.preventDefault()

    if (!dhikrName.trim() || Number(target) <= 0) {
      alert('Please enter a Dhikr name and a valid target.')
      return
    }

    onAdd(dhikrName.trim(), Number(target))

    setDhikrName('')
    setTarget('')
  }

  // Start editing a Dhikr
  function startEditing(record) {
    setEditingId(record.id)
    setEditName(record.dhikr_name)
    setEditTarget(String(record.target))
  }

  // Cancel editing
  function cancelEditing() {
    setEditingId(null)
    setEditName('')
    setEditTarget('')
  }

  // Save edited Dhikr
  function handleEditSubmit(e) {
    e.preventDefault()

    if (!editName.trim() || Number(editTarget) <= 0) {
      alert('Please enter a Dhikr name and a valid target.')
      return
    }

    onEdit(editingId, editName.trim(), Number(editTarget))
    cancelEditing()
  }

  return (
    <div className="my-dhikr-page">
      <h1>My Dhikr</h1>

      <p>Manage your daily Dhikr records.</p>

      {/* Add Dhikr Form */}
      <form className="add-dhikr-form" onSubmit={handleSubmit}>
        <h2>Add New Dhikr</h2>

        <input
          type="text"
          placeholder="Enter Dhikr name"
          value={dhikrName}
          onChange={(e) => setDhikrName(e.target.value)}
        />

        <input
          type="number"
          placeholder="Enter target"
          value={target}
          onChange={(e) => setTarget(e.target.value)}
        />

        <button className="add-dhikr-button" type="submit">
          Add Dhikr
        </button>
      </form>

      {/* Dhikr Records */}
      <div className="dhikr-list">
        {records.map((record) => (
          <div className="dhikr-counter-card" key={record.id}>
            <h2>{record.dhikr_name}</h2>

            {/* Edit Form */}
            {editingId === record.id ? (
              <form onSubmit={handleEditSubmit}>
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  placeholder="Dhikr name"
                />

                <input
                  type="number"
                  value={editTarget}
                  onChange={(e) => setEditTarget(e.target.value)}
                  placeholder="Target"
                />

                <button className="save-dhikr-button" type="submit">
                  Save Changes
                </button>

                <button
                  className="cancel-dhikr-button"
                  type="button"
                  onClick={cancelEditing}
                >
                  Cancel
                </button>
              </form>
            ) : (
              <button
                className="edit-dhikr-button"
                type="button"
                onClick={() => startEditing(record)}
              >
                Edit
              </button>
            )}

            {/* Delete Button */}
            <button
              className="delete-dhikr-button"
              type="button"
              onClick={() => {
                const confirmed = window.confirm(
                  `Are you sure you want to delete ${record.dhikr_name}?`
                )

                if (confirmed) {
                  onDelete(record.id)
                }
              }}
            >
              Delete
            </button>

            <p>Current Count: {record.current_count}</p>

            <p>
              Progress: {
                record.target > 0
                  ? Math.min(
                      (record.current_count / record.target) * 100,
                      100
                    ).toFixed(1)
                  : 0
              }%
            </p>

            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{
                  width: `${
                    record.target > 0
                      ? Math.min(
                          (record.current_count / record.target) * 100,
                          100
                        )
                      : 0
                  }%`,
                }}
              ></div>
            </div>

            <p>Target: {record.target}</p>

            <p>
              Created: {new Date(record.created_at).toLocaleDateString()}
            </p>

            <p>
              Last Counted: {
                record.last_counted_at
                  ? new Date(record.last_counted_at).toLocaleString()
                  : 'Not counted yet'
              }
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default MyDhikr
