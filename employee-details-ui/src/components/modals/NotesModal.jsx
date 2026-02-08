import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  IconButton,
  TextField,
  Avatar,
  Divider
} from "@mui/material";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import { useState } from "react";

export default function NotesModal({ open, onClose, employee }) {
  const [notes, setNotes] = useState([
    {
      id: 1,
      author: "eevent",
      text: "test",
      date: "05/02/2026"
    }
  ]);

  const [newNote, setNewNote] = useState("");

  const handleAdd = () => {
    if (!newNote.trim()) return;

    setNotes([
      ...notes,
      {
        id: Date.now(),
        author: "You",
        text: newNote,
        date: new Date().toLocaleDateString("en-GB")
      }
    ]);

    setNewNote("");
  };

  const handleDelete = (id) => {
    setNotes(notes.filter((n) => n.id !== id));
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      {/* HEADER */}
      <DialogTitle className="flex items-center gap-2">
        Notes
        <span className="bg-blue-600 text-white text-xs px-2 py-0.5 rounded-full">
          {notes.length}
        </span>
      </DialogTitle>

      <DialogContent className="space-y-3">
        {/* NOTES LIST */}
        {notes.map((note) => (
          <div
            key={note.id}
            className="flex justify-between items-start gap-3 p-3 border rounded-md"
          >
            <div className="flex gap-3">
              <Avatar sx={{ width: 32, height: 32 }}>
                {note.author[0].toUpperCase()}
              </Avatar>

              <div>
                <p className="text-sm font-medium">{note.author}</p>
                <p className="text-sm text-gray-700">{note.text}</p>
              </div>
            </div>

            <div className="flex flex-col items-end gap-1">
              <IconButton
                size="small"
                onClick={() => handleDelete(note.id)}
              >
                <DeleteOutlineIcon
                  fontSize="small"
                  className="text-red-500"
                />
              </IconButton>
              <span className="text-xs text-gray-500">
                {note.date}
              </span>
            </div>
          </div>
        ))}

        <Divider />

        {/* ADD NOTE */}
        <TextField
          placeholder="Add Note"
          multiline
          minRows={4}
          fullWidth
          value={newNote}
          onChange={(e) => setNewNote(e.target.value)}
        />
      </DialogContent>

      {/* ACTIONS */}
      <DialogActions>
        <Button onClick={onClose}>Close</Button>
        <Button
          variant="contained"
          onClick={handleAdd}
          disabled={!newNote.trim()}
        >
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
}
