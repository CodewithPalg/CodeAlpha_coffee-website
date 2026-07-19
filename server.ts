/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';
import { createClient } from '@supabase/supabase-js';

import { INITIAL_CATEGORIES, INITIAL_PRODUCTS, INITIAL_BLOGS, INITIAL_COUPONS, INITIAL_REVIEWS } from './src/data/initialData';
import { Category, Product, User, Order, Review, Newsletter, ContactMessage, Blog, Coupon, Cart } from './src/types';

const DB_FILE = path.join(process.cwd(), 'db.json');
const PORT = 3000;

// Sessions database in memory
const SESSIONS = new Map<string, string>(); // token -> userId

// Database Schema interface
interface DatabaseSchema {
  users: (User & { passwordHash: string })[];
  products: Product[];
  categories: Category[];
  orders: Order[];
  reviews: Review[];
  blogs: Blog[];
  coupons: Coupon[];
  newsletters: Newsletter[];
  contactMessages: ContactMessage[];
}

// Read database
function readDB(): DatabaseSchema {
  if (!fs.existsSync(DB_FILE)) {
    // Write initial database structure
    const initialDB: DatabaseSchema = {
      users: [
        {
          id: 'admin-1',
          name: 'Brewmaster Admin',
          email: 'admin@brewhaven.com',
          role: 'admin',
          phone: '+1 (555) 123-4567',
          passwordHash: 'admin123', // Simple hash for local dev
          address: {
            street: '100 Espresso Way',
            city: 'Portland',
            state: 'OR',
            postalCode: '97201',
            country: 'USA'
          }
        },
        {
          id: 'cust-1',
          name: 'Jane Doe',
          email: 'customer@example.com',
          role: 'customer',
          phone: '+1 (555) 987-6543',
          passwordHash: 'cust123',
          address: {
            street: '456 Arabica Ln',
            city: 'Seattle',
            state: 'WA',
            postalCode: '98101',
            country: 'USA'
          }
        }
      ],
      products: INITIAL_PRODUCTS,
      categories: INITIAL_CATEGORIES,
      orders: [
        {
          id: 'ord-1001',
          userId: 'cust-1',
          customerName: 'Jane Doe',
          email: 'customer@example.com',
          phone: '+1 (555) 987-6543',
          shippingAddress: {
            street: '456 Arabica Ln',
            city: 'Seattle',
            state: 'WA',
            postalCode: '98101',
            country: 'USA'
          },
          paymentMethod: 'Cash on Delivery',
          status: 'Delivered',
          items: [
            {
              id: 'ord-item-1',
              productId: 'prod-1',
              productName: 'Andean Gold Geisha',
              productImage: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?q=80&w=600',
              price: 28.90,
              quantity: 1,
              weight: '250g'
            },
            {
              id: 'ord-item-2',
              productId: 'prod-8',
              productName: 'Artisanal Ribbed Ceramic Mug',
              productImage: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?q=80&w=600',
              price: 16.00,
              quantity: 1,
              weight: '350ml'
            }
          ],
          discount: 0,
          shippingCharge: 5.00,
          tax: 3.59,
          total: 49.49,
          createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString() // 3 days ago
        }
      ],
      reviews: INITIAL_REVIEWS,
      blogs: INITIAL_BLOGS,
      coupons: INITIAL_COUPONS,
      newsletters: [
        { id: 'news-1', email: 'newsletter@brewhaven.com', subscribedAt: new Date().toISOString() }
      ],
      contactMessages: [
        {
          id: 'msg-1',
          name: 'Alex Rivera',
          email: 'alex@example.com',
          subject: 'Wholesale Inquiry',
          message: 'Hello, we are opening a boutique cafe in Chicago and would love to enquire about sourcing wholesale lots of your Andean Gold Geisha beans. Looking forward to your response.',
          createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
        }
      ]
    };
    fs.writeFileSync(DB_FILE, JSON.stringify(initialDB, null, 2), 'utf-8');
    return initialDB;
  }
  return JSON.parse(fs.readFileSync(DB_FILE, 'utf-8'));
}

// Write database
function writeDB(data: DatabaseSchema) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
}

async function startServer() {
  const app = express();
  app.use(express.json());

  // Force seed loading at startup
  readDB();

  // Helper middleware for session check
  const getUserFromHeader = (req: express.Request): User | null => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) return null;
    const token = authHeader.substring(7);
    const userId = SESSIONS.get(token);
    if (!userId) return null;
    
    const db = readDB();
    const user = db.users.find(u => u.id === userId);
    if (!user) return null;
    
    const { passwordHash, ...safeUser } = user;
    return safeUser;
  };

  // ----------------------------------------------------
  // AUTH API
  // ----------------------------------------------------
  app.post('/api/auth/register', (req, res) => {
    const { name, email, password, phone, address } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Name, email and password are required' });
    }

    const db = readDB();
    const existing = db.users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (existing) {
      return res.status(400).json({ error: 'Email already registered' });
    }

    const newUser = {
      id: 'cust-' + Math.random().toString(36).substr(2, 9),
      name,
      email: email.toLowerCase(),
      role: 'customer' as const,
      phone: phone || '',
      passwordHash: password, // For dev simplification, store simply
      address: address || {
        street: '',
        city: '',
        state: '',
        postalCode: '',
        country: ''
      }
    };

    db.users.push(newUser);
    writeDB(db);

    const token = 'tok-' + Math.random().toString(36).substr(2, 9) + Math.random().toString(36).substr(2, 9);
    SESSIONS.set(token, newUser.id);

    const { passwordHash, ...safeUser } = newUser;
    res.json({ token, user: safeUser });
  });

  app.post('/api/auth/login', (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const db = readDB();
    const user = db.users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (!user || user.passwordHash !== password) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const token = 'tok-' + Math.random().toString(36).substr(2, 9) + Math.random().toString(36).substr(2, 9);
    SESSIONS.set(token, user.id);

    const { passwordHash, ...safeUser } = user;
    res.json({ token, user: safeUser });
  });

  app.post('/api/auth/logout', (req, res) => {
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.substring(7);
      SESSIONS.delete(token);
    }
    res.json({ success: true });
  });

  app.get('/api/auth/me', (req, res) => {
    const user = getUserFromHeader(req);
    if (!user) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
    res.json({ user });
  });

  app.put('/api/auth/profile', (req, res) => {
    const authUser = getUserFromHeader(req);
    if (!authUser) return res.status(401).json({ error: 'Unauthorized' });

    const { name, phone, address } = req.body;
    const db = readDB();
    const userIndex = db.users.findIndex(u => u.id === authUser.id);
    
    if (userIndex === -1) return res.status(404).json({ error: 'User not found' });

    if (name) db.users[userIndex].name = name;
    if (phone !== undefined) db.users[userIndex].phone = phone;
    if (address) db.users[userIndex].address = address;

    writeDB(db);

    const { passwordHash, ...safeUser } = db.users[userIndex];
    res.json({ user: safeUser });
  });

  // ----------------------------------------------------
  // PRODUCTS & CATEGORIES
  // ----------------------------------------------------
  app.get('/api/categories', (req, res) => {
    const db = readDB();
    res.json(db.categories);
  });

  app.post('/api/categories', (req, res) => {
    const authUser = getUserFromHeader(req);
    if (!authUser || authUser.role !== 'admin') return res.status(403).json({ error: 'Forbidden' });

    const { name, slug, description, image, icon } = req.body;
    if (!name || !slug) return res.status(400).json({ error: 'Name and slug are required' });

    const db = readDB();
    const newCategory: Category = {
      id: 'cat-' + Math.random().toString(36).substr(2, 9),
      name,
      slug,
      description: description || '',
      image: image || 'https://images.unsplash.com/photo-151097252790b-af4f42df8e5f?q=80&w=600',
      icon: icon || 'Coffee'
    };

    db.categories.push(newCategory);
    writeDB(db);
    res.json(newCategory);
  });

  app.get('/api/products', (req, res) => {
    const db = readDB();
    res.json(db.products);
  });

  app.get('/api/products/:slug', (req, res) => {
    const db = readDB();
    const product = db.products.find(p => p.slug === req.params.slug);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.json(product);
  });

  app.post('/api/products', (req, res) => {
    const authUser = getUserFromHeader(req);
    if (!authUser || authUser.role !== 'admin') return res.status(403).json({ error: 'Forbidden' });

    const productData = req.body;
    if (!productData.name || !productData.slug || !productData.categoryId || !productData.price) {
      return res.status(400).json({ error: 'Name, slug, category, and price are required' });
    }

    const db = readDB();
    const newProduct: Product = {
      id: 'prod-' + (db.products.length + 1),
      ...productData,
      rating: 5.0,
      ratingCount: 0,
      images: productData.images || [productData.image],
      flavorNotes: productData.flavorNotes || [],
      brewingRecommendations: productData.brewingRecommendations || [],
    };

    db.products.push(newProduct);
    writeDB(db);
    res.json(newProduct);
  });

  app.put('/api/products/:id', (req, res) => {
    const authUser = getUserFromHeader(req);
    if (!authUser || authUser.role !== 'admin') return res.status(403).json({ error: 'Forbidden' });

    const productId = req.params.id;
    const db = readDB();
    const index = db.products.findIndex(p => p.id === productId);
    if (index === -1) return res.status(404).json({ error: 'Product not found' });

    db.products[index] = {
      ...db.products[index],
      ...req.body
    };

    writeDB(db);
    res.json(db.products[index]);
  });

  app.delete('/api/products/:id', (req, res) => {
    const authUser = getUserFromHeader(req);
    if (!authUser || authUser.role !== 'admin') return res.status(403).json({ error: 'Forbidden' });

    const productId = req.params.id;
    const db = readDB();
    const initialLength = db.products.length;
    db.products = db.products.filter(p => p.id !== productId);
    
    if (db.products.length === initialLength) {
      return res.status(404).json({ error: 'Product not found' });
    }

    writeDB(db);
    res.json({ success: true });
  });

  // ----------------------------------------------------
  // ORDERS API
  // ----------------------------------------------------
  app.get('/api/orders', (req, res) => {
    const authUser = getUserFromHeader(req);
    if (!authUser) return res.status(401).json({ error: 'Unauthorized' });

    const db = readDB();
    if (authUser.role === 'admin') {
      // Admin sees ALL orders
      res.json(db.orders);
    } else {
      // Customer sees only their own orders
      const userOrders = db.orders.filter(o => o.userId === authUser.id);
      res.json(userOrders);
    }
  });

  app.get('/api/orders/:id', (req, res) => {
    const authUser = getUserFromHeader(req);
    if (!authUser) return res.status(401).json({ error: 'Unauthorized' });

    const db = readDB();
    const order = db.orders.find(o => o.id === req.params.id);
    if (!order) return res.status(404).json({ error: 'Order not found' });

    if (authUser.role !== 'admin' && order.userId !== authUser.id) {
      return res.status(403).json({ error: 'Forbidden' });
    }

    res.json(order);
  });

  app.post('/api/orders', (req, res) => {
    const authUser = getUserFromHeader(req);
    // Note: We also support guest checkouts, but if they have header, let's tie it
    const { 
      customerName, email, phone, shippingAddress, paymentMethod,
      items, couponCode, discount, shippingCharge, tax, total 
    } = req.body;

    if (!customerName || !email || !phone || !shippingAddress || !items || items.length === 0) {
      return res.status(400).json({ error: 'Missing shipping details or order items' });
    }

    const db = readDB();

    // Check inventory stock and decrease count
    for (const item of items) {
      const prod = db.products.find(p => p.id === item.productId);
      if (prod) {
        if (prod.stockCount < item.quantity) {
          return res.status(400).json({ error: `Not enough stock for ${prod.name}. Available: ${prod.stockCount}` });
        }
        prod.stockCount -= item.quantity;
        if (prod.stockCount <= 0) {
          prod.stockStatus = 'Out of Stock';
        } else if (prod.stockCount < 10) {
          prod.stockStatus = 'Low Stock';
        }
      }
    }

    const newOrder: Order = {
      id: 'ord-' + (1000 + db.orders.length + Math.floor(Math.random() * 900)),
      userId: authUser ? authUser.id : 'guest-' + Math.random().toString(36).substr(2, 9),
      customerName,
      email,
      phone,
      shippingAddress,
      paymentMethod,
      status: 'Pending',
      items,
      couponCode,
      discount: discount || 0,
      shippingCharge: shippingCharge || 0,
      tax: tax || 0,
      total,
      createdAt: new Date().toISOString()
    };

    db.orders.push(newOrder);
    writeDB(db);

    res.json(newOrder);
  });

  app.put('/api/orders/:id/status', (req, res) => {
    const authUser = getUserFromHeader(req);
    if (!authUser || authUser.role !== 'admin') return res.status(403).json({ error: 'Forbidden' });

    const orderId = req.params.id;
    const { status } = req.body;
    if (!status) return res.status(400).json({ error: 'Status is required' });

    const db = readDB();
    const index = db.orders.findIndex(o => o.id === orderId);
    if (index === -1) return res.status(404).json({ error: 'Order not found' });

    db.orders[index].status = status;
    writeDB(db);

    res.json(db.orders[index]);
  });

  // ----------------------------------------------------
  // REVIEWS API
  // ----------------------------------------------------
  app.get('/api/reviews/:productId', (req, res) => {
    const db = readDB();
    const productReviews = db.reviews.filter(r => r.productId === req.params.productId);
    res.json(productReviews);
  });

  app.post('/api/reviews', (req, res) => {
    const { productId, rating, comment, userName } = req.body;
    if (!productId || !rating || !comment) {
      return res.status(400).json({ error: 'Product ID, rating and comment are required' });
    }

    const db = readDB();
    
    const newReview: Review = {
      id: 'rev-' + Math.random().toString(36).substr(2, 9),
      productId,
      userName: userName || 'Anonymous Connoisseur',
      rating: Number(rating),
      comment,
      createdAt: new Date().toISOString()
    };

    db.reviews.push(newReview);

    // Re-calculate the average rating for the product
    const product = db.products.find(p => p.id === productId);
    if (product) {
      const productReviews = db.reviews.filter(r => r.productId === productId);
      const totalRating = productReviews.reduce((sum, r) => sum + r.rating, 0);
      product.rating = Number((totalRating / productReviews.length).toFixed(1));
      product.ratingCount = productReviews.length;
    }

    writeDB(db);
    res.json(newReview);
  });

  // ----------------------------------------------------
  // NEWSLETTER & CONTACT API
  // ----------------------------------------------------
  app.post('/api/newsletter', (req, res) => {
    const { email } = req.body;
    if (!email) return res.status(400).json({ error: 'Email is required' });

    const db = readDB();
    const exists = db.newsletters.some(n => n.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      return res.json({ success: true, message: 'Already subscribed' });
    }

    const newSub: Newsletter = {
      id: 'news-' + Math.random().toString(36).substr(2, 9),
      email: email.toLowerCase(),
      subscribedAt: new Date().toISOString()
    };

    db.newsletters.push(newSub);
    writeDB(db);

    res.json({ success: true, message: 'Subscribed successfully!' });
  });

  app.get('/api/newsletter', (req, res) => {
    const authUser = getUserFromHeader(req);
    if (!authUser || authUser.role !== 'admin') return res.status(403).json({ error: 'Forbidden' });

    const db = readDB();
    res.json(db.newsletters);
  });

  app.post('/api/contact', (req, res) => {
    const { name, email, subject, message } = req.body;
    if (!name || !email || !subject || !message) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    const db = readDB();
    const newMessage: ContactMessage = {
      id: 'msg-' + Math.random().toString(36).substr(2, 9),
      name,
      email,
      subject,
      message,
      createdAt: new Date().toISOString()
    };

    db.contactMessages.push(newMessage);
    writeDB(db);

    res.json({ success: true, message: 'Message sent successfully! Our coffee specialists will contact you shortly.' });
  });

  app.get('/api/contact', (req, res) => {
    const authUser = getUserFromHeader(req);
    if (!authUser || authUser.role !== 'admin') return res.status(403).json({ error: 'Forbidden' });

    const db = readDB();
    res.json(db.contactMessages);
  });

  // ----------------------------------------------------
  // BLOGS API
  // ----------------------------------------------------
  app.get('/api/blogs', (req, res) => {
    const db = readDB();
    res.json(db.blogs);
  });

  app.get('/api/blogs/:slug', (req, res) => {
    const db = readDB();
    const blog = db.blogs.find(b => b.slug === req.params.slug);
    if (!blog) return res.status(404).json({ error: 'Blog post not found' });
    res.json(blog);
  });

  // ----------------------------------------------------
  // COUPONS API
  // ----------------------------------------------------
  app.get('/api/coupons', (req, res) => {
    const authUser = getUserFromHeader(req);
    if (!authUser || authUser.role !== 'admin') return res.status(403).json({ error: 'Forbidden' });

    const db = readDB();
    res.json(db.coupons);
  });

  app.post('/api/coupons', (req, res) => {
    const authUser = getUserFromHeader(req);
    if (!authUser || authUser.role !== 'admin') return res.status(403).json({ error: 'Forbidden' });

    const { code, discountType, value, minSpend } = req.body;
    if (!code || !discountType || value === undefined) {
      return res.status(400).json({ error: 'Code, discount type, and value are required' });
    }

    const db = readDB();
    const newCoupon: Coupon = {
      code: code.toUpperCase(),
      discountType,
      value: Number(value),
      minSpend: minSpend ? Number(minSpend) : undefined,
      isActive: true
    };

    db.coupons.push(newCoupon);
    writeDB(db);
    res.json(newCoupon);
  });

  app.post('/api/coupons/validate', (req, res) => {
    const { code, subtotal } = req.body;
    if (!code) return res.status(400).json({ error: 'Coupon code is required' });

    const db = readDB();
    const coupon = db.coupons.find(c => c.code.toUpperCase() === code.toUpperCase() && c.isActive);
    if (!coupon) {
      return res.status(400).json({ error: 'Invalid or expired coupon code' });
    }

    if (coupon.minSpend && subtotal < coupon.minSpend) {
      return res.status(400).json({ error: `Minimum spend of $${coupon.minSpend} required for this coupon` });
    }

    res.json(coupon);
  });

  // ----------------------------------------------------
  // APPOINTMENTS & SUPABASE CONNECTION API
  // ----------------------------------------------------
  
  // Initialize Supabase Client using environment vars, with direct fallback to user's provided project details
  const SUPABASE_URL = process.env.SUPABASE_URL || 'https://muyjfeepfuhubarfeley.supabase.co';
  const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY || 'sb_publishable_IukoC9XZPU5pjBXJK_jWtw_zHkYomiQ';
  const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

  app.get('/api/appointments', async (req, res) => {
    const user = getUserFromHeader(req);
    
    try {
      let query = supabase.from('appointments').select('*');
      if (user && user.role !== 'admin') {
        query = query.or(`email.eq.${user.email},user_id.eq.${user.id}`);
      } else if (req.query.email) {
        query = query.eq('email', req.query.email as string);
      }
      
      const { data, error } = await query.order('date', { ascending: true });
      if (error) throw error;
      
      return res.json({ appointments: data || [], source: 'supabase' });
    } catch (error: any) {
      console.error('Supabase fetch error, falling back to local file:', error.message || error);
      
      const db = readDB();
      const localAppointments = (db as any).appointments || [];
      
      let filtered = localAppointments;
      if (user && user.role !== 'admin') {
        filtered = localAppointments.filter((a: any) => a.email === user.email || a.userId === user.id);
      } else if (req.query.email) {
        filtered = localAppointments.filter((a: any) => a.email === req.query.email);
      }
      
      return res.json({ 
        appointments: filtered, 
        source: 'local',
        warning: 'Using local backup because Supabase table "appointments" is not found or not initialized yet.',
        sql_setup: `create table appointments (
  id uuid default gen_random_uuid() primary key,
  user_id text,
  name text not null,
  email text not null,
  phone text,
  date text not null,
  time text not null,
  service_type text not null,
  guests int default 1,
  special_requests text,
  status text default 'Confirmed',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);`
      });
    }
  });

  app.post('/api/appointments', async (req, res) => {
    const user = getUserFromHeader(req);
    const { name, email, phone, date, time, serviceType, guests, specialRequests } = req.body;
    
    if (!name || !email || !date || !time || !serviceType) {
      return res.status(400).json({ error: 'Name, email, date, time and service type are required.' });
    }
    
    const appointmentData = {
      user_id: user ? user.id : 'guest-' + Math.random().toString(36).substr(2, 9),
      name,
      email,
      phone: phone || '',
      date,
      time,
      service_type: serviceType,
      guests: guests ? Number(guests) : 1,
      special_requests: specialRequests || '',
      status: 'Confirmed'
    };
    
    // Save locally as secondary backup
    const db = readDB();
    if (!(db as any).appointments) {
      (db as any).appointments = [];
    }
    
    const localRecord = {
      id: 'app-' + Math.random().toString(36).substr(2, 9),
      userId: appointmentData.user_id,
      ...appointmentData,
      serviceType: appointmentData.service_type,
      specialRequests: appointmentData.special_requests,
      createdAt: new Date().toISOString()
    };
    (db as any).appointments.push(localRecord);
    writeDB(db);
    
    try {
      const { data, error } = await supabase
        .from('appointments')
        .insert([appointmentData])
        .select();
        
      if (error) throw error;
      
      return res.json({ 
        success: true, 
        appointment: data ? data[0] : localRecord, 
        source: 'supabase',
        message: 'Appointment successfully synchronized and saved directly to your Supabase cloud database!'
      });
    } catch (error: any) {
      console.error('Supabase insert error, saved locally as backup:', error.message || error);
      return res.json({ 
        success: true, 
        appointment: localRecord, 
        source: 'local',
        warning: 'Saved appointment locally. Supabase setup warning: ' + (error.message || 'Table "appointments" does not exist yet.'),
        sql_setup: `create table appointments (
  id uuid default gen_random_uuid() primary key,
  user_id text,
  name text not null,
  email text not null,
  phone text,
  date text not null,
  time text not null,
  service_type text not null,
  guests int default 1,
  special_requests text,
  status text default 'Confirmed',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);`
      });
    }
  });

  // ----------------------------------------------------
  // VITE & STATIC SERVING
  // ----------------------------------------------------
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Brew Haven Full-Stack server booted at http://localhost:${PORT}`);
  });
}

startServer();
