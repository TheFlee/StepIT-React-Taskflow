import { useState } from 'react'

function TaskForm({ onAdd }: { onAdd: (title: string) => void }) {
  const [text, setText] = useState('')

  const submit = () => {
    if (!text.trim()) return
    onAdd(text)
    setText('')
  }

  return (
    <div className="d-flex gap-2 mb-4">
      <input
        className="form-control"
        placeholder="Add task..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button className="btn btn-dark" onClick={submit}>
        Add
      </button>
    </div>
  )
}

export default TaskForm