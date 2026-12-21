
function Settings({ user }) {
  return (
    <div className="settings-page">
      <div className="page-heading">
        <h1>Settings</h1>
        <p>Manage your Dhikr Counter account and preferences.</p>
      </div>

      <div className="settings-card">
        <h2>Account Information</h2>
        <p className="settings-description">
          Your account details
        </p>

        <div className="settings-info">
          <span>Email Address</span>
          <strong>{user?.email}</strong>
        </div>
      </div>

      <div className="settings-card">
        <h2>Application Information</h2>
        <p className="settings-description">
          Details about your application
        </p>

        <div className="settings-info">
          <span>Application</span>
          <strong>Dhikr Counter</strong>
        </div>

        <div className="settings-info">
          <span>Version</span>
          <strong>1.0</strong>
        </div>
      </div>
    </div>
  )
}

export default Settings
