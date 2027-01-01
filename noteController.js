const notes = require("../data/notes");

// 1. GET all notes
const getAllNotes = (req, res) => {
    res.status(200).json({
        success: true,
        data: notes
    });
};

// 2. GET note by ID
const getNoteById = (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            success: false,
            message: "Invalid note ID"
        });
    }

    const note = notes.find(n => n.id === id);

    if (!note) {
        return res.status(404).json({
            success: false,
            message: "Note not found"
        });
    }

    res.status(200).json({
        success: true,
        data: note
    });
};

// 3. CREATE a new note
const createNote = (req, res) => {
    const { title, content } = req.body;

    if (
        typeof title !== "string" ||
        !title.trim() ||
        typeof content !== "string" ||
        !content.trim()
    ) {
        return res.status(400).json({
            success: false,
            message: "Title and content are required"
        });
    }

    const newNote = {
        id: notes.length > 0
            ? Math.max(...notes.map(n => n.id)) + 1
            : 1,
        title: title.trim(),
        content: content.trim()
    };

    notes.push(newNote);

    res.status(201).json({
        success: true,
        message: "Note created successfully",
        data: newNote
    });
};

// 4. UPDATE an existing note
const updateNote = (req, res) => {
    const id = Number(req.params.id);
    const { title, content } = req.body;

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            success: false,
            message: "Invalid note ID"
        });
    }

    const note = notes.find(n => n.id === id);

    if (!note) {
        return res.status(404).json({
            success: false,
            message: "Note not found"
        });
    }

    if (
        typeof title !== "string" ||
        !title.trim() ||
        typeof content !== "string" ||
        !content.trim()
    ) {
        return res.status(400).json({
            success: false,
            message: "Title and content are required"
        });
    }

    note.title = title.trim();
    note.content = content.trim();

    res.status(200).json({
        success: true,
        message: "Note updated successfully",
        data: note
    });
};

// 5. DELETE a note
const deleteNote = (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            success: false,
            message: "Invalid note ID"
        });
    }

    const index = notes.findIndex(n => n.id === id);

    if (index === -1) {
        return res.status(404).json({
            success: false,
            message: "Note not found"
        });
    }

    const deletedNote = notes.splice(index, 1)[0];

    res.status(200).json({
        success: true,
        message: "Note deleted successfully",
        data: deletedNote
    });
};

module.exports = {
    getAllNotes,
    getNoteById,
    createNote,
    updateNote,
    deleteNote
};