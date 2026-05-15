// server.js
const customers = require(`./public/customers.json`); 
const orders = require(`./public/orders.json`); 
const products = require(`./public/products.json`); 
// orders, products;

const cors = require("cors");
const express = require("express");
const app = express();
const server = require("http").createServer(app);

app.set("view engine", "ejs");

// Middleware to parse urlencoded form data
app.use(express.urlencoded({ extended: true }));

// Serve static files from the "public" folder
app.use(express.static("public"));

const corsOptions = {
  origin: "*",
};

app.use(cors(corsOptions));
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Headers", "Content-Type");
  next();
});

// Define routes
app.get("/", (req, res) => {
  res.render("index");
});
//------------------------- Data APIs --------------------
// const cache = {};

// // Lazy load data
// function getData(name) {
//   if (!cache[name]) {
//     cache[name] = require(`./public/${name}.json`);
//   }
//   return cache[name];
// }

app.get("/customers", (req, res) => {
  // res.send(getData("customers"));
  res.send(customers);
});

app.get("/customers/:id", (req, res) => {
  // const customers = getData("customers");
  const id = req.params.id.toLowerCase();
  const data = customers.filter(
    x => x.CustomerID.toLowerCase() === id
  );
  res.send(data);
});

app.get("/orders", (req, res) => {
  // res.send(getData("orders"));
  res.send(orders);
});

app.get("/orders/:id", (req, res) => {
  // const orders = getData("orders");
  const id = req.params.id.toLowerCase();
  const data = orders.filter(
    x => x.CustomerID.toLowerCase() === id
  );
  res.send(data);
});

app.get("/products", (req, res) => {
  // res.send(getData("products"));
  res.send(products);
});
//------------------------- Data APIs --------------------

server.listen(
  //{ port: process.env.PORT, host: "0.0.0.0" },
  { port: 3000, host: "0.0.0.0" },
  function (err, address) {
    if (err) {
      console.error(err);
      process.exit(1);
    }
    console.log(`Your app is running!`);
  }
);

