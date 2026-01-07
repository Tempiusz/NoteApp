import { useEffect, useReducer, useState } from "react"
import { notesReducer } from "./reducers/notesReducer"
import { fetchNotes, addNote, deleteNote, updateNote } from "./services/api"

export default function App() {
  const [notes, dispatch] = useReducer(notesReducer, [])
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")
  const [editingId, setEditingId] = useState(null)

  useEffect(() => {
    fetchNotes().then(notes =>
      dispatch({ type: "SET", notes })
    )
  }, [])

  const submit = async () => {
    if (editingId) {
      const noteToUpdate = notes.find(n => n.id === editingId)
      const updatedNote = {
        ...noteToUpdate,
        title,
        content
      }
      const updated = await updateNote(updatedNote)
      dispatch({ type: "SET", notes: updated })
      setEditingId(null)
    } else {
      const updated = await addNote({ title, content })
      dispatch({ type: "SET", notes: updated })
    }

    setTitle("")
    setContent("")
  }



  return (
    <div>
      <h1>Notes</h1>

      <input
        value={title}
        onChange={e => setTitle(e.target.value)}
        placeholder="title"
      />

      <textarea
        value={content}
        onChange={e => setContent(e.target.value)}
        placeholder="content"
      />

      <button onClick={submit}>
        {editingId ? "Save" : "Add"}
      </button>

      <ul>
        {notes.map(n => (
          <li key={n.id}>
            <h3>{n.title}</h3>
            <p>{n.content}</p>
            <small>{new Date(n.createdAt).toLocaleString()}</small>
            <br />
            <button onClick={() =>
              deleteNote(n.id).then(notes =>
                dispatch({ type: "SET", notes })
              )
            }>
              Delete
            </button>
            <button onClick={() => {
              setEditingId(n.id)
              setTitle(n.title)
              setContent(n.content)
            }}>
              Edit
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
