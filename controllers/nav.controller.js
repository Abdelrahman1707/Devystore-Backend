const NavItem = require('../models/nav.model');

// GET all nav items (public)
exports.getNavItems = async (req, res) => {
  try {
    const items = await NavItem.find({ isActive: true }).sort({ order: 1 });
    res.json({ data: items });
  } catch (err) {
    res.status(500).json({ message: 'Error fetching nav items', error: err.message });
  }
};

// GET all nav items including inactive (admin)
exports.getAllNavItems = async (req, res) => {
  try {
    const items = await NavItem.find().sort({ order: 1 });
    res.json({ data: items });
  } catch (err) {
    res.status(500).json({ message: 'Error fetching nav items', error: err.message });
  }
};

// CREATE a new nav item (admin)
exports.createNavItem = async (req, res) => {
  try {
    const { label, url, order, isActive } = req.body;
    const item = await NavItem.create({ label, url, order, isActive });
    res.status(201).json({ message: 'Nav item created', data: item });
  } catch (err) {
    res.status(500).json({ message: 'Error creating nav item', error: err.message });
  }
};

// UPDATE a nav item (admin)
exports.updateNavItem = async (req, res) => {
  try {
    const { id } = req.params;
    const item = await NavItem.findByIdAndUpdate(id, req.body, { new: true });
    if (!item) return res.status(404).json({ message: 'Nav item not found' });
    res.json({ message: 'Nav item updated', data: item });
  } catch (err) {
    res.status(500).json({ message: 'Error updating nav item', error: err.message });
  }
};

// DELETE a nav item (admin)
exports.deleteNavItem = async (req, res) => {
  try {
    const { id } = req.params;
    const item = await NavItem.findByIdAndDelete(id);
    if (!item) return res.status(404).json({ message: 'Nav item not found' });
    res.json({ message: 'Nav item deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Error deleting nav item', error: err.message });
  }
};

// BULK UPDATE nav items order (admin)
exports.updateNavOrder = async (req, res) => {
  try {
    const { items } = req.body; // Array of { _id, order }
    for (const item of items) {
      await NavItem.findByIdAndUpdate(item._id, { order: item.order });
    }
    res.json({ message: 'Nav order updated' });
  } catch (err) {
    res.status(500).json({ message: 'Error updating nav order', error: err.message });
  }
};

// SEED default nav items if none exist
exports.seedNavItems = async (req, res) => {
  try {
    const count = await NavItem.countDocuments();
    if (count > 0) {
      return res.json({ message: 'Nav items already exist', data: await NavItem.find().sort({ order: 1 }) });
    }

    const defaults = [
      { label: 'Products', url: '/product-list', order: 1, isActive: true },
      { label: 'Account', url: '/account', order: 2, isActive: true },
      { label: 'Contact', url: '/contact', order: 3, isActive: true },
      { label: 'Profile', url: '/account', order: 4, isActive: true },
      { label: 'Cart', url: '/cart', order: 5, isActive: true }
    ];

    const items = await NavItem.insertMany(defaults);
    res.status(201).json({ message: 'Default nav items created', data: items });
  } catch (err) {
    res.status(500).json({ message: 'Error seeding nav items', error: err.message });
  }
};
