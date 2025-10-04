import express from 'express';
import { getAllNotes, createNote, updateNote, deleteNote } from 'notesController.js';

const router = express.Router();

router.get('/', (req, res) => {getAllNotes(req, res);});
router.post('/', (req, res) => {createNote(req, res);});
router.put('/:id', (req, res) => {updateNote(req, res);});
router.delete('/:id', (req, res) => {deleteNote(req, res);}); 

export default router;

//mongodb+srv://divyansh4706_db_user:Vv9DmysaSLjQxg88@cluster0.evhixdo.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0