const express = require('express');
const path = require('path')
const dotenv = require('dotenv');
dotenv.config();
const dbConnect = require('./config/database.config')
dbConnect()
const corsMiddleware = require('./middlewares/cors.middleware');

const app = express();



app.use(express.json());
app.use(corsMiddleware);
app.use('/uploads', express.static(path.join(__dirname,'uploads')));
app.use('/api/products', require('./routes/products.route'));
app.use('/api/user', require('./routes/user.route'));
app.use('/api/auth', require('./routes/auth.route') );
app.use('/api/purchase', require('./routes/purchase.route'));
app.use('/api/report', require('./routes/report.route'));
app.use('/api/admin', require('./routes/admin.route'));
app.use('/api/cart', require('./routes/cart.route'));
app.use('/api/order', require('./routes/order.route'));
app.use('/api/nav', require('./routes/nav.route'));
app.use('/api/pages', require('./routes/page.route'));
app.use('/api/faq', require('./routes/faq.route'));

const port = process.env.PORT;
app.listen(port,()=>{
    console.log(`server is running at port ${port}`);
});