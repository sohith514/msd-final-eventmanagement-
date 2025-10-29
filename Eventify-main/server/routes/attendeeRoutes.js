import express from 'express';
import authMiddleware from '../middlewares/authMiddleware.js';
import attendeeController from '../controllers/attendeeController.js';

const router = express.Router();

// ✅ Register an attendee (authenticated)
router.post('/', authMiddleware, attendeeController.registerAttendee);

// ✅ Get all attendees for an event (public)
router.get('/:eventId', attendeeController.getEventAttendees);

// ✅ Cancel a registration (attendee themselves, authenticated)
router.put('/:attendeeId', authMiddleware, attendeeController.cancelAttendee);

// ✅ Delete an attendee (admin only, authenticated)
router.delete('/:attendeeId', authMiddleware, attendeeController.deleteAttendee);

// 🔁 Get all registrations for current user (authenticated)
router.get('/my-registrations', authMiddleware, attendeeController.getMyAttendees);

export default router;
