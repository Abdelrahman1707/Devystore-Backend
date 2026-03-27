const Page = require('../models/page.model');

// PUBLIC: Get a page by its slug (e.g., 'about' or 'contact')
exports.getPageBySlug = async (req, res) => {
  try {
    const { slug } = req.params;
    const page = await Page.findOne({ slug });
    if (!page) {
      return res.status(404).json({ message: 'Page not found' });
    }
    res.json({ data: page });
  } catch (err) {
    res.status(500).json({ message: 'Error retrieving page', error: err.message });
  }
};

// ADMIN: Get all pages 
exports.getAllPages = async (req, res) => {
  try {
    const pages = await Page.find().sort({ createdAt: -1 });
    res.json({ data: pages });
  } catch (err) {
    res.status(500).json({ message: 'Error retrieving pages', error: err.message });
  }
};

// ADMIN: Update existing page
exports.updatePage = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content } = req.body;
    const page = await Page.findByIdAndUpdate(id, { title, content }, { new: true });
    if (!page) {
      return res.status(404).json({ message: 'Page not found' });
    }
    res.json({ message: 'Page updated successfully', data: page });
  } catch (err) {
    res.status(500).json({ message: 'Error updating page', error: err.message });
  }
};

// ADMIN: Seed default pages (About & Contact)
exports.seedPages = async (req, res) => {
  try {
    const count = await Page.countDocuments();
    if (count > 0) {
      return res.json({ message: 'Pages already exist', data: await Page.find() });
    }

    const defaultPages = [
      {
        slug: 'about',
        title: 'About Us',
        content: '<p>Welcome to DEVYSTORE! We are committed to providing you with premium professional apparel. Founded in 2026, we focus on timeless designs.</p>'
      },
      {
        slug: 'contact',
        title: 'Contact Us',
        content: '<p>If you have any questions or need assistance with your order, feel free to reach out to our team at support@devystore.com. We typically respond within 1 business day.</p>'
      }
    ];

    const pages = await Page.insertMany(defaultPages);
    res.status(201).json({ message: 'Default pages seeded', data: pages });
  } catch (err) {
    res.status(500).json({ message: 'Error seeding pages', error: err.message });
  }
};
