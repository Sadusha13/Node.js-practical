import mongoose from 'mongoose';
import { contactSchema } from '../models/crmModel.js';

const Contact = mongoose.model('Contact', contactSchema);

// GET all contacts
export const getContacts = async (req, res) => {
    try {
        const contacts = await Contact.find({});
        res.status(200).json(contacts);
    } catch (err) {
        res.status(500).json(err);
    }
};

// POST new contact
export const addNewContact = async (req, res) => {
    try {
        const newContact = new Contact(req.body);
        const savedContact = await newContact.save();
        res.status(201).json(savedContact);
    } catch (err) {
        res.status(500).json(err);
    }
};

export const getcontactwithID = async (req, res) => {
    try {
        const contact = await Contact.findById(req.params.contactId);
        res.status(200).json(contact);
    } catch (err) {
        res.status(500).json(err);
    }
};

export const updateContact = async (req, res) => {
    try {
        const contact = await Contact.findOneAndUpdate({ _id: req.params.contactId }, req.body, { new: true });
        res.status(200).json(contact);
    } catch (err) {
        res.status(500).json(err);
    }
};

export const deleteContact = async (req, res) => {
    try {
        const contact = await Contact.findByIdAndDelete(req.params.contactId);

        res.status(200).json({
    message: 'Successfully deleted contact',
});
    } catch (err) {
        res.status(500).json({
            error: err.message
        });
    }
};