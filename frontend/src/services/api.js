const API = "http://localhost:3001"

export const fetchNotes = () =>
  fetch(`${API}/notes`).then(r => r.json())

export const addNote = note =>
  fetch(`${API}/notes`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(note)
  }).then(r => r.json())

export const deleteNote = id =>
  fetch(`${API}/notes/${id}`, {
    method: "DELETE"
  }).then(r => r.json())

export const updateNote = note =>
  fetch(`${API}/notes`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(note)
  }).then(r => r.json())
