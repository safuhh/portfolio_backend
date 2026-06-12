const Contact = require('../models/Contact');

const submitContactForm = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    const newContact = new Contact({
      name,
      email,
      subject,
      message,
    });

    await newContact.save();

    res.status(201).json({
      success: true,
      message: 'Your message has been received. Thank you for reaching out!'
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.message || 'Something went wrong. Please try again.'
    });
  }
};

module.exports = {
  submitContactForm,
};
