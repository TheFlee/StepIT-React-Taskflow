import type { Task } from '../App'

function TaskList({
  tasks,
  onToggle,
  onDelete
}: {
  tasks: Task[]
  onToggle: (id: number) => void
  onDelete: (id: number) => void
}) {
  return (
    <div className="list-group">
      {tasks.map(task => (
        <div
          key={task.id}
          className="list-group-item d-flex justify-content-between align-items-center"
        >
          <div
            onClick={() => onToggle(task.id)}
            style={{
              cursor: 'pointer',
              textDecoration: task.done ? 'line-through' : 'none',
              opacity: task.done ? 0.5 : 1
            }}
          >
            {task.title}
          </div>

          <button
            className="btn btn-sm btn-outline-danger"
            onClick={() => onDelete(task.id)}
          >
            ×
          </button>
        </div>
      ))}
    </div>
  )
}

export default TaskList