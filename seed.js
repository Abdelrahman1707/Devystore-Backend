const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/products.model');

dotenv.config();

const products = [
    {
        name: 'iPhone 15 Pro',
        desc: 'Experience the next generation of iPhone with Titanium design and A17 Pro chip.',
        price: 999,
        stock: 50,
        imgURL: 'https://images.unsplash.com/photo-1696446701796-da61225697cc?q=80&w=2070&auto=format&fit=crop',
        slug: 'iphone-15-pro'
    },
    {
        name: 'Samsung Galaxy S24 Ultra',
        desc: 'The ultimate Galaxy experience with AI-powered features and stunning zoom.',
        price: 1199,
        stock: 40,
        imgURL: 'https://images.unsplash.com/photo-1707241280387-995f5737bcce?q=80&w=2070&auto=format&fit=crop',
        slug: 'samsung-s24-ultra'
    },
    {
        name: 'MacBook Pro 14" M3',
        desc: 'Supercharged by M3 Pro chip for professionals who demand extreme performance.',
        price: 1999,
        stock: 25,
        imgURL: 'https://images.unsplash.com/photo-1517336714460-4c9889a10acc?q=80&w=2070&auto=format&fit=crop',
        slug: 'macbook-pro-m3'
    },
    {
        name: 'Sony WH-1000XM5',
        desc: 'Industry-leading noise cancellation and premium sound quality.',
        price: 349,
        stock: 100,
        imgURL: 'https://images.unsplash.com/photo-1618366712277-7c0331a98661?q=80&w=1974&auto=format&fit=crop',
        slug: 'sony-wh1000xm5'
    },
    {
        name: 'iPad Pro M2',
        desc: 'The most advanced iPad with Liquid Retina XDR display and Thunderbolt.',
        price: 799,
        stock: 35,
        imgURL: 'https://images.unsplash.com/photo-1544244015-0cd4b3ff2091?q=80&w=2031&auto=format&fit=crop',
        slug: 'ipad-pro-m2'
    },
    {
        name: 'Dell XPS 15',
        desc: 'Stunning 4K OLED display and powerful performance for creators.',
        price: 1899,
        stock: 15,
        imgURL: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?q=80&w=2066&auto=format&fit=crop',
        slug: 'dell-xps-15'
    }
];

const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to MongoDB');

        await Product.deleteMany({});
        console.log('Cleared existing products');

        await Product.insertMany(products);
        console.log('Added fake products');

        mongoose.connection.close();
    } catch (error) {
        console.error('Error seeding database:', error);
    }
};

seedDB();
