import Contact from '../models/Contact.js';
import { demoStore, makeId } from '../config/demoStore.js';
import { isMongoReady } from '../config/db.js';

export const createContact = async (req, res) => {
  if (!isMongoReady()) {
    const contact = { _id: makeId(), ...req.body, createdAt: new Date() };
    demoStore.contacts.unshift(contact);
    return res.status(201).json({ message: 'Message saved successfully', contact });
  }

  const contact = await Contact.create(req.body);
  res.status(201).json({ message: 'Message saved successfully', contact });
};

export const getContacts = async (_req, res) => {
  if (!isMongoReady()) return res.json(demoStore.contacts);

  const contacts = await Contact.find().sort({ createdAt: -1 });
  res.json(contacts);
};
