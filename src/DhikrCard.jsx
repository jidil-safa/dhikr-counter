function DhikrCard(props) {
  return (
    <div className="dashboard-card">
      <h3>{props.title}</h3>
      <h2>{props.count}</h2>
      <p>{props.description}</p>
    </div>
  )
}

export default DhikrCard