import express from 'express';
import authMiddleware from '../middlewares/authMiddleware.js';
import {
  createEvent,
  getEvents,
  getEventById,
  updateEvent,
  deleteEvent,
  getMyEvents
} from '../controllers/eventController.js';

import { getEventAttendees } from '../controllers/attendeeController.js'; // ✅ Correct import

const router = express.Router();

router.post('/', authMiddleware, createEvent);
router.get('/', getEvents);
router.get('/my-events', authMiddleware, getMyEvents);
router.get('/:id', getEventById);
router.put('/:id', authMiddleware, updateEvent);
router.delete('/:id', authMiddleware, deleteEvent);

// Get attendees for a specific event
router.get('/:id/attendees', getEventAttendees);

export default router;
