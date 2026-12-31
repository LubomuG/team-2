import { useProgress } from './useProgress'
import './progress.css'

export default function ProgressBar({ total }) {
  const { count } = useProgress()

  return (
    <div className="progress">
      <span id="progress-label">Відкрито {count} з {total}</span>
      <progress value={count} max={total} aria-labelledby="progress-label" />
    </div>
  )
}
