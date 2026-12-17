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

app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("MongoDB Connected Successfully");
    try {
      await mongoose.connection.collection("orders").dropIndex("orderId_1");
      console.log("Dropped stale orderId_1 index");
    } catch (e) {
      // Index already dropped or does not exist
    }
  })
  .catch((err) => console.log("MongoDB Connection Error:", err.message));


const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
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


const orderSchema = new mongoose.Schema({
  orderid: {
    type: String,
    unique: true,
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
    res.status(500).json({ error: err.message });
  }
});



// CREATE PRODUCT (Keep this if you already have it below)
app.post("/products", async (req, res) => {
  try {
    const newProduct = new Product(req.body);
    await newProduct.save();
    res.status(201).json(newProduct);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// =====================================
// ORDER APIs
// =====================================

// CREATE ORDER (Matches App.js handlePlaceOrder)
app.post("/orders", async (req, res) => {
  try {
    const { productId, ordername, ordercontact, orderlocation } = req.body;

    // 1. Validate required fields
    if (!productId || !ordername || !ordercontact || !orderlocation) {
      return res.status(400).json({ message: "All order fields are required" });
    }

    // 2. Find the product by ID
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    // 3. Generate a unique String orderid (matches your schema + crypto import)
    const generatedOrderId = "ORD-" + crypto.randomBytes(3).toString("hex").toUpperCase();

    const now = new Date();
    const orderdate = now.toISOString().split("T")[0];
    const ordertime = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

    // 4. Save order matching every field in your orderSchema
    const newOrder = new Order({
      orderid: generatedOrderId,
      productId: product._id,
      orderproduct: product.name,
      productimage: product.image || "https://placehold.co/300x180?text=Product",
      orderprice: product.price,
      ordername,
      ordercontact,
      orderlocation,
      orderpayment: "Cash on Delivery",
      orderstatus: "Order Placed",
      orderdate,
      ordertime,
    });

    await newOrder.save();

    // 5. Return { order: newOrder } so App.js can read response.data.order.orderid
    res.status(201).json({ order: newOrder });
  } catch (err) {
    console.error("Create Order Error:", err);
    res.status(500).json({ message: err.message || "Failed to place order" });
  }
});

// GET ALL ORDERS (For OrderTracking.jsx)
// GET ALL ORDERS
app.get("/orders", async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET SINGLE ORDER BY ORDERID (e.g. /orders/ORD-A1B2C3)
// 1. Keep your GET all orders route above it
app.get("/orders", async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 2. PASTE THIS ROUTE RIGHT HERE (replaces any old app.get("/orders/:orderid"))
app.get("/orders/:query", async (req, res) => {
  try {
    const q = req.params.query.trim();
    const isObjectId = mongoose.Types.ObjectId.isValid(q);

    const order = await Order.findOne({
      $or: [
        { orderid: { $regex: new RegExp(`^${q}$`, "i") } },
        { orderproduct: { $regex: new RegExp(q, "i") } },
        ...(isObjectId ? [{ productId: q }] : [])
      ]
    }).sort({ createdAt: -1 });

    if (!order) {
      return res.status(404).json({ message: "No matching order found" });
    }

    res.json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 3. Keep your PUT /orders/:orderid and app.listen(...) below it


// UPDATE ORDER STATUS (Optional: for updating Shipped / In Transit / Delivered)
app.put("/orders/:orderid", async (req, res) => {
  try {
    const updatedOrder = await Order.findOneAndUpdate(
      { orderid: req.params.orderid },
      req.body,
      { new: true }
    );
    if (!updatedOrder) {
      return res.status(404).json({ message: "Order not found" });
    }
    res.json(updatedOrder);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});
// DELETE PRODUCT BY MONGODB _id
app.delete("/products/:id", async (req, res) => {
  try {
    const deletedProduct = await Product.findByIdAndDelete(req.params.id);
    if (!deletedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json({ message: "Product deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
