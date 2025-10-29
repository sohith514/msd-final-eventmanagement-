// controllers/eventController.js

// In-memory storage
const events = [];

// ===============================
// Create Event
// ===============================
export const createEvent = (req, res) => {
  if (!req.user) return res.status(401).json({ error: 'Unauthorized' });
  if (!['Organizer', 'Admin'].includes(req.user.role)) return res.status(403).json({ error: 'Forbidden' });

  const { name, startDate, endDate, description, status, capacity, location } = req.body;
  if (!name || !startDate || !endDate) return res.status(400).json({ error: 'Bad Request', message: 'Name, startDate, and endDate are required' });

  const newEvent = {
    id: Date.now().toString(),
    name,
    startDate,
    endDate,
    description: description || '',
    status: status || 'Scheduled',
    capacity: capacity || null,
    location: location || 'Virtual',
    ownerId: req.user.id,
  };

  events.push(newEvent);
  res.status(201).json({ success: true, data: newEvent });
};

// ===============================
// Get All Events
// ===============================
export const getEvents = (req, res) => {
  res.status(200).json({ success: true, data: events });
};

// ===============================
// Get Event by ID
// ===============================
export const getEventById = (req, res) => {
  const event = events.find(e => e.id === req.params.id);
  if (!event) return res.status(404).json({ error: 'Not Found' });
  res.status(200).json({ success: true, data: event });
};

// ===============================
// Update Event
// ===============================
export const updateEvent = (req, res) => {
  if (!req.user) return res.status(401).json({ error: 'Unauthorized' });
  if (!['Organizer', 'Admin'].includes(req.user.role)) return res.status(403).json({ error: 'Forbidden' });

  const event = events.find(e => e.id === req.params.id);
  if (!event) return res.status(404).json({ error: 'Not Found' });

  if (req.user.role === 'Organizer' && event.ownerId !== req.user.id) {
    return res.status(403).json({ error: 'Forbidden', message: 'Organizers can only update their own events' });
  }

  // Only update provided fields
  const allowedFields = ['name', 'startDate', 'endDate', 'description', 'status', 'capacity', 'location'];
  allowedFields.forEach(field => {
    if (req.body[field] !== undefined) event[field] = req.body[field];
  });

  res.status(200).json({ success: true, data: event });
};

// ===============================
// Delete Event
// ===============================
export const deleteEvent = (req, res) => {
  if (!req.user) return res.status(401).json({ error: 'Unauthorized' });
  if (!['Organizer', 'Admin'].includes(req.user.role)) return res.status(403).json({ error: 'Forbidden' });

  const index = events.findIndex(e => e.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Not Found' });

  const event = events[index];
  if (req.user.role === 'Organizer' && event.ownerId !== req.user.id) {
    return res.status(403).json({ error: 'Forbidden', message: 'Organizers can only delete their own events' });
  }

  events.splice(index, 1);
  res.status(200).json({ success: true, message: 'Event deleted' });
};

// ===============================
// Get My Events
// ===============================
export const getMyEvents = (req, res) => {
  if (!req.user) return res.status(401).json({ error: 'Unauthorized' });

  const myEvents = req.user.role === 'Organizer'
    ? events.filter(e => e.ownerId === req.user.id)
    : events; // Admin sees all

  res.status(200).json({ success: true, data: myEvents });
};

export default {
  createEvent,
  getEvents,
  getEventById,
  updateEvent,
  deleteEvent,
  getMyEvents,
};
