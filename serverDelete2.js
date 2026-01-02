const express = require("express");

const app = express();

// Middleware to parse JSON body
app.use(express.json());

// In-memory storage (fake database)
const notes = [];

/* ============================
   GET all notes
   ============================ */
app.get("/notes", (req, res) => {
    res.json(notes);
});

/* ============================
   GET single note by id
   ============================ */
app.get("/notes/:id", (req, res) => {
    const id = Number(req.params.id);

    const note = notes.find(n => n.id === id);

    if (!note) {
        return res.status(404).json({
            message: "Note not found"
        });
    }

    res.json(note);
});

/* ============================
   POST create new note
   ============================ */
app.post("/notes", (req, res) => {
    const { title, content } = req.body;

    if (!title || !content) {
        return res.status(400).json({
            message: "Title and content are required"
        });
    }

    const newNote = {
        id: notes.length + 1,
        title,
        content
    };

    notes.push(newNote);

    res.status(201).json(newNote);
});

/* ============================
   PUT update existing note
   ============================ */
app.put("/notes/:id", (req, res) => {
    const id = Number(req.params.id);

    const note = notes.find(n => n.id === id);

    if (!note) {
        return res.status(404).json({
            message: "Note not found"
        });
    }

    const { title, content } = req.body;

    if (title !== undefined) {
        note.title = title;
    }

    if (content !== undefined) {
        note.content = content;
    }

    res.json(note);
});

/* ============================
   DELETE note
   ============================ */
app.delete("/notes/:id", (req, res) => {
    const id = Number(req.params.id);

    const index = notes.findIndex(n => n.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Note not found"
        });
    }

    notes.splice(index, 1);

    res.json({
        message: "Note deleted successfully"
    });
});

/* ============================
   START SERVER
   ============================ */
app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
