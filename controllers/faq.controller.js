const FAQ = require('../models/faq.model');

// PUBLIC: Get all active FAQs
exports.getFAQs = async (req, res) => {
  try {
    const faqs = await FAQ.find({ isActive: true }).sort({ order: 1 });
    res.json({ data: faqs });
  } catch (err) {
    res.status(500).json({ message: 'Error fetching FAQs', error: err.message });
  }
};

// ADMIN: Get all FAQs (including inactive)
exports.getAllFAQs = async (req, res) => {
  try {
    const faqs = await FAQ.find().sort({ order: 1 });
    res.json({ data: faqs });
  } catch (err) {
    res.status(500).json({ message: 'Error fetching FAQs', error: err.message });
  }
};

// ADMIN: Create FAQ
exports.createFAQ = async (req, res) => {
  try {
    const { question, answer, order, isActive } = req.body;
    const faq = await FAQ.create({ question, answer, order, isActive });
    res.status(201).json({ message: 'FAQ created', data: faq });
  } catch (err) {
    res.status(500).json({ message: 'Error creating FAQ', error: err.message });
  }
};

// ADMIN: Update FAQ
exports.updateFAQ = async (req, res) => {
  try {
    const { id } = req.params;
    const faq = await FAQ.findByIdAndUpdate(id, req.body, { new: true });
    if (!faq) return res.status(404).json({ message: 'FAQ not found' });
    res.json({ message: 'FAQ updated', data: faq });
  } catch (err) {
    res.status(500).json({ message: 'Error updating FAQ', error: err.message });
  }
};

// ADMIN: Delete FAQ
exports.deleteFAQ = async (req, res) => {
  try {
    const { id } = req.params;
    const faq = await FAQ.findByIdAndDelete(id);
    if (!faq) return res.status(404).json({ message: 'FAQ not found' });
    res.json({ message: 'FAQ deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Error deleting FAQ', error: err.message });
  }
};

// ADMIN: Seed default FAQs
exports.seedFAQs = async (req, res) => {
  try {
    const count = await FAQ.countDocuments();
    if (count > 0) {
      return res.json({ message: 'FAQs already exist', data: await FAQ.find().sort({ order: 1 }) });
    }

    const defaults = [
      { question: 'How long does shipping take?', answer: 'Standard shipping takes 3-5 business days. Express shipping is available for 1-2 business days delivery.', order: 1, isActive: true },
      { question: 'What is your return policy?', answer: 'We offer a 30-day return policy on all unused items in their original packaging. Simply contact our support team to initiate a return.', order: 2, isActive: true },
      { question: 'Do you ship internationally?', answer: 'Yes, we ship to over 50 countries worldwide. International shipping typically takes 7-14 business days.', order: 3, isActive: true },
      { question: 'How can I track my order?', answer: 'Once your order has been shipped, you will receive a tracking number via email. You can use this number to track your package on our website or the carrier\'s website.', order: 4, isActive: true },
      { question: 'What payment methods do you accept?', answer: 'We accept all major credit cards (Visa, Mastercard, American Express), PayPal, and Apple Pay.', order: 5, isActive: true },
      { question: 'How do I contact customer support?', answer: 'You can reach our customer support team through the Contact page on our website, or email us at support@devystore.com. We respond within 24 hours.', order: 6, isActive: true }
    ];

    const faqs = await FAQ.insertMany(defaults);
    res.status(201).json({ message: 'Default FAQs created', data: faqs });
  } catch (err) {
    res.status(500).json({ message: 'Error seeding FAQs', error: err.message });
  }
};
