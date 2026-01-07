import { v4 as uuid } from "uuid"

export const createNote = (notes, { title, content }) => [
  ...notes,
  {
    id: uuid(),
    title,
    content,
    createdAt: new Date().toISOString()
  }
]

export const updateNote = (notes, updated) =>
  notes.map(n => n.id === updated.id ? updated : n)

export const deleteNote = (notes, id) =>
  notes.filter(n => n.id !== id)
