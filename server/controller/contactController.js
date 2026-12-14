import Contact from "../models/contactModel.js";


export const createContact = async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;

    if (!name || !email || !phone || !message) {
      return res.status(400).json({uccess:false, message: 'All fields are required' });
    }

    const newContact = await Contact.create({ name, email, phone, message });

    res.status(201).json({success:true, message: 'Contact created successfully', contact: newContact });
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

export const getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find();
    res.status(200).json({
        success:true,
        message:"Fetch contacts successfull",
        contacts
    });
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

export const deleteContact = async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);

    if (!contact) {
      return res.status(404).json({ message: 'Contact not found' });
    }

    await contact.deleteOne();

    res.status(200).json({ message: 'Contact deleted successfully',contact });
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};
