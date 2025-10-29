// controllers/attendeeController.js

// In-memory storage
const attendees = [];

// Register Attendee
export const registerAttendee = (req, res) => {
  const { name, email, eventId } = req.body;
  if (!req.user) return res.status(401).json({ error: 'Unauthorized' });
  if (!name || !email || !eventId) return res.status(400).json({ error: 'Bad Request' });

  const newAttendee = {
    id: Date.now().toString(),
    name,
    email,
    eventId,
    userId: req.user.id,
  };

  attendees.push(newAttendee);
  res.status(201).json({ success: true, data: newAttendee });
};

// Get Attendees by Event
export const getEventAttendees = (req, res) => {
  const eventId = req.params.eventId;
  if (!eventId) return res.status(400).json({ error: 'Bad Request' });

  const eventAttendees = attendees.filter(a => a.eventId === eventId);
  res.status(200).json({ success: true, data: eventAttendees });
};

// Cancel Attendee Registration
export const cancelAttendee = (req, res) => {
  const attendeeId = req.params.attendeeId;
  const index = attendees.findIndex(a => a.id === attendeeId);

  if (index === -1) return res.status(404).json({ error: 'Not Found' });

  if (!req.user || attendees[index].userId !== req.user.id)
    return res.status(403).json({ error: 'Forbidden' });

  attendees.splice(index, 1);
  res.status(200).json({ success: true, message: 'Registration cancelled' });
};

// Delete Attendee (Admin)
export const deleteAttendee = (req, res) => {
  const attendeeId = req.params.attendeeId;
  const index = attendees.findIndex(a => a.id === attendeeId);
  if (index === -1) return res.status(404).json({ error: 'Not Found' });

  if (!req.user || req.user.role !== 'Admin') return res.status(403).json({ error: 'Forbidden' });

  attendees.splice(index, 1);
  res.status(200).json({ success: true, message: 'Attendee deleted' });
};

// Get Attendees for Current User
export const getMyAttendees = (req, res) => {
  if (!req.user) return res.status(401).json({ error: 'Unauthorized' });

  const myAttendees = attendees.filter(a => a.userId === req.user.id);
  res.status(200).json({ success: true, data: myAttendees });
};

export default {
  registerAttendee,
  getEventAttendees,
  cancelAttendee,
  deleteAttendee,
  getMyAttendees, // ✅ add this
};
