/*const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const PORT = process.env.PORT || 5000;
const app = express();

app.use(cors());
app.use(express.json());

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/productDB";
mongoose
  .connect(MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log("MongoDB Error:", err));

const database = [
  {
    orderid: 101,
    orderstatus: "In Transit",
    orderlocation: "Chennai, Tamil Nadu",
    orderpayment: "UPI - Paid",
    orderprice: 1000,
    ordername: "Karthika",
    ordercontact: "+91 9876543210",
    orderdate: "2026-12-07",
    orderproduct: "Adidas Running Shoes",
    ordertime: "2026-12-07 18:45:00",
    shippeddate: "2026-12-08",
    shippedtime: "14:30:00",
    shippedlocation: "Bengaluru Warehouse, Karnataka",
    transitlocation: "Salem, Tamil Nadu",
    transitdate: "2026-12-09",
    transittime: "09:15:00",
    delivereddate: "2026-12-10",
    deliveredtime: "11:10:00",
    productimage: "https://unsplash.com"
  },
  {
    orderid: 102,
    orderstatus: "Out for Delivery",
    orderlocation: "Coimbatore, Tamil Nadu",
    orderpayment: "Credit Card - Paid",
    orderprice: 1599,
    ordername: "Priya",
    ordercontact: "+91 9123456780",
    orderdate: "2026-12-06",
    orderproduct: "Wireless Bluetooth Headphones",
    ordertime: "2026-12-06 10:30:00",
    shippeddate: "2026-12-07",
    shippedtime: "11:45:00",
    shippedlocation: "Hyderabad Warehouse, Telangana",
    transitlocation: "Erode, Tamil Nadu",
    transitdate: "2026-12-09",
    transittime: "08:30:00",
    delivereddate: "2026-12-10",
    deliveredtime: "16:20:00",
    productimage: "https://unsplash.com"
  },
  {
    orderid: 103,
    orderstatus: "Delivered",
    orderlocation: "Madurai, Tamil Nadu",
    orderpayment: "Cash on Delivery - Paid",
    orderprice: 899,
    ordername: "Arun",
    ordercontact: "+91 9988776655",
    orderdate: "2026-12-04",
    orderproduct: "Smart Watch",
    ordertime: "2026-12-04 15:20:00",
    shippeddate: "2026-12-05",
    shippedtime: "09:30:00",
    shippedlocation: "Chennai Warehouse, Tamil Nadu",
    transitlocation: "Dindigul, Tamil Nadu",
    transitdate: "2026-12-06",
    transittime: "13:45:00",
    delivereddate: "2026-12-08",
    deliveredtime: "17:10:00",
    productimage: "https://unsplash.com"
  }
];

// Order Tracking Endpoint
app.get("/", (req, res) => {
  res.json(database);
});

// 2. Product Schema & Routes (AdminPanel + UserDashboard)
const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  category: String,
  image: String,
  description: String
});
const Product = mongoose.model("Product", productSchema);
app.post("/products", async (req, res) => {
  try {
    const newProduct = new Product(req.body);
    await newProduct.save();
    const now = new Date().toISOString().slice(0, 19).replace("T", " ");
    database.push({
      orderid: database.length + 101,
      orderstatus: "Order Confirmed",
      orderlocation: "Chennai, Tamil Nadu",
      orderpayment: "UPI - Paid",
      orderprice: newProduct.price,
      ordername: "Customer",
      ordercontact: "+91 9876543210",
      orderdate: now.split(" ")[0],
      orderproduct: newProduct.name,
      ordertime: now,
      shippeddate: "-",
      shippedtime: "",
      shippedlocation: "Awaiting Dispatch",
      transitlocation: "-",
      transitdate: "-",
      transittime: "",
      delivereddate: "",
      deliveredtime: "",
      productimage: newProduct.image || "https://placeholder.com"
    });

    res.status(201).json(newProduct);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.get("/products", async (req, res) => {
  try {
    const dbProducts = await Product.find();

    const defaultProducts = database.slice(0, 3).map((item) => ({
      _id: `default-${item.orderid}`,
      orderid: item.orderid,
      name: item.orderproduct,
      price: item.orderprice,
      category: "Featured",
      image: item.productimage,
      description: `Order #${item.orderid} • ${item.orderstatus}`
    }));

    res.json([...defaultProducts, ...dbProducts]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const userSchema = new mongoose.Schema({
  stud_id: { type: Number, required: false, unique: true },
  name: { type: String, default: "name" },
  email: { type: String, lowercase: false },
  pass: Number,
  phone: Number,
  department: String,
  year: Number,
  rollno: Number,
  status: Boolean,
  nameDup: String,
  passDup: Number,
  emailDup: String
});

const Item = mongoose.model("Item", userSchema);
app.post("/add", async (req, res) => {
    console.log(req.body);
    const user = await Item.create(req.body);
});

const ProductSchema = new mongoose.Schema({
  id: Number,
  name: String,
  price: Number,
  desc: String
});


const newProduct = mongoose.model("newProduct", ProductSchema);
app.post("/addProduct", async(req, res) => {
    const post = await newProduct.create(req.body);
});

app.get('/addProduct/:id',async (req,res)=>{
  const prod=await newProduct.findOne({id:req.params.id})
  res.send(prod)
})

app.put('/addProduct/:id',async (req,res)=>{
  const prod=await newProduct.findOneAndUpdate(
    {id:req.params.id},
    req.body,
    {new:true})

  res.json(prod)
})

app.delete('/addProduct/:id',async (req,res)=>{
  const prod=await newProduct.findOneAndDelete(
    {id:req.params.id}
  )
  res.json(prod)
})


app.get('/addProduct',async(req,res)=>{
  const prod=await newProduct.find()
  res.send(prod)
})

app.listen(PORT, () => {
  console.log("Server running on http://localhost:" + PORT);
});*/



const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const crypto = require("crypto");
require("dotenv").config();

const app = express();

app.use(cors({
  origin: [
    "http://localhost:3000",
    "http://localhost:5173",
    "https://shoptrack-frontend-ruby.vercel.app"
  ],
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());

// =====================================
// DATABASE CONNECTION
// =====================================

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("MongoDB Connected Successfully");

    try {
      // Give old orders without IDs a unique legacy ID.
      const oldOrders = await Order.find({
        $or: [
          { orderid: { $exists: false } },
          { orderid: null },
          { orderid: "" }
        ]
      }).select("_id");

      for (const order of oldOrders) {
        await Order.updateOne(
          { _id: order._id },
          { $set: { orderid: `OLD-${order._id}` } }
        );
      }

      // Replace an old regular unique index with a partial unique index.
      const indexes = await Order.collection.indexes();

      const oldIndex = indexes.find(
        index =>
          index.name === "orderid_1" &&
          !index.partialFilterExpression
      );

      if (oldIndex) {
        await Order.collection.dropIndex("orderid_1");
      }

      await Order.collection.createIndex(
        { orderid: 1 },
        {
          unique: true,
          partialFilterExpression: {
            orderid: { $type: "string" }
          },
          name: "orderid_1"
        }
      );

      console.log("Order ID index verified");
    } catch (error) {
      console.error("Index setup error:", error.message);
    }
  })
  .catch(err => {
    console.log("MongoDB Connection Error:", err.message);
  });

// =====================================
// PRODUCT SCHEMA
// =====================================

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  category: {
    type: String,
    default: "General"
  },
  image: {
    type: String,
    default: ""
  },
  description: {
    type: String,
    default: ""
  }
}, { timestamps: true });

const Product = mongoose.model("Product", productSchema);

// =====================================
// ORDER SCHEMA
// =====================================

const orderSchema = new mongoose.Schema({
  orderid: {
    type: String,
    required: true
  },

  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product",
    required: true
  },

  orderproduct: String,
  productimage: String,
  orderprice: Number,

  ordername: String,
  ordercontact: String,
  orderlocation: String,

  orderpayment: {
    type: String,
    default: "Cash on Delivery"
  },

  orderstatus: {
    type: String,
    default: "Order Placed"
  },

  orderdate: String,
  ordertime: String,

  shippeddate: String,
  shippedtime: String,
  shippedlocation: String,

  transitdate: String,
  transittime: String,
  transitlocation: String,

  delivereddate: String,
  deliveredtime: String

}, { timestamps: true });

// Partial unique index avoids conflicts with legacy missing IDs.
orderSchema.index(
  { orderid: 1 },
  {
    unique: true,
    partialFilterExpression: {
      orderid: { $type: "string" }
    },
    name: "orderid_1"
  }
);

const Order = mongoose.model("Order", orderSchema);

// =====================================
// HOME ROUTE
// =====================================

app.get("/", (req, res) => {
  res.send("E-Commerce Backend is Running");
});

// =====================================
// PRODUCT APIs
// =====================================

// GET ALL PRODUCTS

app.get("/products", async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ADD PRODUCT

app.post("/products", async (req, res) => {
  try {
    const { name, price, category, image, description } = req.body;

    if (!name || price === undefined || Number(price) <= 0) {
      return res.status(400).json({
        message: "Valid product name and price are required"
      });
    }

    const product = await Product.create({
      name,
      price: Number(price),
      category,
      image,
      description
    });

    res.status(201).json(product);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// EDIT PRODUCT

app.put("/products/:id", async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid product ID" });
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!updatedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(updatedProduct);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE PRODUCT

app.delete("/products/:id", async (req, res) => {
  try {
    const deletedProduct = await Product.findByIdAndDelete(req.params.id);

    if (!deletedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json({ message: "Product deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// =====================================
// ORDER APIs
// =====================================

// CREATE NEW ORDER

app.post("/orders", async (req, res) => {
  try {
    const {
      productId,
      ordername,
      ordercontact,
      orderlocation
    } = req.body;

    if (!productId || !ordername || !ordercontact || !orderlocation) {
      return res.status(400).json({
        message: "All order fields are required"
      });
    }

    if (!mongoose.Types.ObjectId.isValid(productId)) {
      return res.status(400).json({
        message: "Invalid product ID"
      });
    }

    // Find the exact selected product.
    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({
        message: "Selected product not found"
      });
    }

    // Generate a unique order ID.
    const generatedOrderId =
      "ORD-" +
      Date.now() +
      "-" +
      crypto.randomBytes(4).toString("hex").toUpperCase();

    const now = new Date();

    const newOrder = new Order({
      orderid: generatedOrderId,

      productId: product._id,

      orderproduct: product.name,
      productimage: product.image,
      orderprice: product.price,

      ordername,
      ordercontact,
      orderlocation,

      orderpayment: "Cash on Delivery",
      orderstatus: "Order Placed",

      orderdate: now.toISOString().split("T")[0],
      ordertime: now.toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit"
      })
    });

    await newOrder.save();

    console.log("New Order Created:", newOrder.orderid);

    res.status(201).json({
      message: "Order placed successfully",
      order: newOrder
    });

  } catch (err) {
    console.error("Create Order Error:", err);

    res.status(500).json({
      message: err.message || "Failed to place order"
    });
  }
});

// GET ALL ORDERS

app.get("/orders", async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET EXACT ORDER BY ORDER ID

app.get("/orders/:orderid", async (req, res) => {
  try {
    const order = await Order.findOne({
      orderid: req.params.orderid
    });

    if (!order) {
      return res.status(404).json({
        message: "Order not found"
      });
    }

    res.json(order);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// UPDATE ORDER STATUS
app.put("/orders/:orderid", async (req, res) => {
  try {
    const update = { ...req.body };

    const now = new Date();
    const date = now.toISOString().split("T")[0];
    const time = now.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit"
    });

    if (update.orderstatus === "Shipped") {
      update.shippeddate = date;
      update.shippedtime = time;
    } else if (update.orderstatus === "In Transit") {
      update.transitdate = date;
      update.transittime = time;
    } else if (update.orderstatus === "Delivered") {
      update.delivereddate = date;
      update.deliveredtime = time;
    }

    const updatedOrder = await Order.findOneAndUpdate(
      { orderid: req.params.orderid },
      { $set: update },
      { new: true, runValidators: true }
    );

    if (!updatedOrder) {
      return res.status(404).json({ message: "Order not found" });
    }

    res.json(updatedOrder);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});
// =====================================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});



/*
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());
const atlasURI = 'mongodb+srv://karthika:karthika7@cluster0.zrqvpf8.mongodb.net/expenseTrackerDB?retryWrites=true&w=majority';
mongoose.connect(atlasURI)
  .then(() => console.log('Connected to MongoDB Atlas'))
  .catch((err) => console.error('MongoDB Atlas connection error:', err));

const expenseSchema = new mongoose.Schema({
  productId: { type: String, required: true, unique: true, trim: true },
  productName: { type: String, required: true },
  category: { type: String, required: true },
  price: { type: Number, required: true }
});
const Expense = mongoose.model('Expense', expenseSchema);
app.post('/expenses', async (req, res) => {
  try {
    const newExpense = new Expense(req.body);
    await newExpense.save();
    res.status(201).json(newExpense);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ error: 'Product ID already exists! Please enter a unique Product ID.' });
    }
    res.status(400).json({ error: err.message });
  }
});
app.put('/expenses/:productId', async (req, res) => {
  try {
    const updated = await Expense.findOneAndUpdate(
      { productId: req.params.productId },
      req.body,
      { returnDocument: 'after', runValidators: true }
    );
    if (!updated) return res.status(404).json({ message: 'Product ID not found' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});
app.get('/expenses', async (req, res) => {
  try {
    const expenses = await Expense.find();
    res.json(expenses);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/expenses/:id', async (req, res) => {
  try {
    const deleted = await Expense.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Product not found' });
    res.json({ message: 'Deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(5000, () => console.log('Server running on port 5000'));
*/