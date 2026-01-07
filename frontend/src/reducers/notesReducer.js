export const notesReducer = (state, action) => {
  switch (action.type) {
    case "SET":
      return action.notes
    case "ADD":
      return [...state, action.note]
    case "DELETE":
      return state.filter(n => n.id !== action.id)
    default:
      return state
  }
}
