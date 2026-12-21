import { useState, useEffect } from 'react'
function DhikrCounter({ record, onCount, onReset }) {
    const [count, setCount] = useState(record.current_count)
    useEffect(() => {
  setCount(record.current_count)
}, [record.current_count])
    const target = record.target
    const progress = Math.min((count / target) * 100, 100)
    const isCompleted = count >= target
    const remaining = Math.max(target - count, 0)

    return (
  <div className="dhikr-counter-card">
    <h2>{record.dhikr_name}</h2>
    <h1>{count}</h1>
    <p className="counter-info">Target: {target}</p>
    <p className="counter-info">Remaining: {remaining}</p>
    <p className="counter-info">Progress: {progress}%</p>

    <div className="progress-bar">
  <div
    className="progress-fill"
    style={{ width: `${progress}%` }}>
  </div>

</div>

{isCompleted && <p>Target Completed! 🎉</p>}

   <button
  className="count-button"
  onClick={onCount} 
  disabled={isCompleted}
>
  + Count
</button>

    <button
  className="reset-button"
  onClick={onReset}
>
  Reset
</button>

  </div>
)

}

export default DhikrCounter