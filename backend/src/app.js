import express from "express"
import cors from "cors"
import {
  getNotes,
  addNote,
  editNote,
  removeNote
} from "./notes/handlers.js"

const app = express()
app.use(cors())
app.use(express.json())

app.get("/notes", getNotes)
app.post("/notes", addNote)
app.put("/notes", editNote)
app.delete("/notes/:id", removeNote)

app.listen(3001, () =>
  console.log("Backend running on 3001")
)
