// const express = require("express");
// const path = require("path");
// const mongoose = require("mongoose");
// require("dotenv").config({path : path.join(__dirname, '..' , 'config.env')});


// const authRouter = require('./routes/auth');
// const adminRouter = require('./routes/admin');
// const productRouter = require('./routes/product');
// const userRouter = require('./routes/user');
// const offersRouter = require('./routes/offers');
// const app = express();
// const PORT = process.env.PORT;
// const userName = process.env.DB_USERNAME;
// const password = encodeURIComponent(process.env.DB_PASSWORD);
// const DB = `mongodb+srv://${userName}:${password}@cluster0.fkliyeh.mongodb.net/flutterzon?retryWrites=true&w=majority`


// // middleware
// app.use(express.json());
// app.use(authRouter);
// app.use(adminRouter);
// app.use(productRouter);
// app.use(userRouter);
// app.use(offersRouter);

// mongoose.connect(DB).then(()=>{
//     console.log('Mongoose Connected!');
// }).catch((e)=>{
//     console.log(e);
// })


// app.get("/flutterzon" , (req, res) => {
//     res.send("Welcome to Flutterzon!");
// })

// app.listen(PORT, "0.0.0.0",() => {
//     console.log(`Connected at PORT : ${PORT}`)
// })

// module.exports = app;






const express = require("express");
const path = require("path");
const mongoose = require("mongoose");

require("dotenv").config({
  path: path.join(__dirname, "..", "config.env"),
});

const authRouter = require("./routes/auth");
const adminRouter = require("./routes/admin");
const productRouter = require("./routes/product");
const userRouter = require("./routes/user");
const offersRouter = require("./routes/offers");

const app = express();

const PORT = process.env.PORT || 3000;

// LOCAL MONGODB CONNECTION
const DB = "mongodb://127.0.0.1:27017/Amzon";

// middleware
app.use(express.json());

app.use(authRouter);
app.use(adminRouter);
app.use(productRouter);
app.use(userRouter);
app.use(offersRouter);

// MongoDB Connection
mongoose
  .connect(DB)
  .then(() => {
    console.log("MongoDB Connected Successfully!");
  })
  .catch((e) => {
    console.log("MongoDB Error:");
    console.log(e);
  });

// Test Route
app.get("/flutterzon", (req, res) => {
  res.send("Welcome to Flutterzon!");
});

// Server Start
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on PORT ${PORT}`);
});

module.exports = app;