import fs from "fs"
import { join } from "path"

const FILE = join("src", "notes", "notes.json")

const loadNotes = () => {
  if (!fs.existsSync(FILE)) return []
  return JSON.parse(fs.readFileSync(FILE, "utf-8"))
}

const saveNotes = (notes) => {
  fs.writeFileSync(FILE, JSON.stringify(notes, null, 2))
}

import {
  createNote,
  updateNote,
  deleteNote
} from "./domain.js"

let notes = loadNotes()

export const getNotes = (req, res) => {
  res.json(notes)
}

export const addNote = (req, res) => {
  notes = createNote(notes, req.body)
  saveNotes(notes)
  res.json(notes)
}

export const editNote = (req, res) => {
  notes = updateNote(notes, req.body)
  saveNotes(notes)
  res.json(notes)
}

export const removeNote = (req, res) => {
  notes = deleteNote(notes, req.params.id)
  saveNotes(notes)
  res.json(notes)
}