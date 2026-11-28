const { SchemaType } = require("mongoose");
const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const MONGO_URL = "mongodb://127.0.0.1:27017/hell";

main()
  .then(() => {
    console.log("Connected to DB");
   
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect(MONGO_URL);
}
const CustomerSchema = new Schema({
  name: String,
  orders: [{
    type: Schema.Types.ObjectId, // Capital 'I'
    ref: "Order"
  }],
  default:[]
});

const OrderSchema = new Schema({
  item: String,
  price: Number,
});

// 3. Fixed Model Names & Schemas
const Order = mongoose.model("Order", OrderSchema);
const Customer = mongoose.model("Customer", CustomerSchema); // Linked to CustomerSchema

const addcustomer = async () => {
  try {
    let cust1 = new Customer({
      name: "rahul kumar",
    });

    // Note: Make sure "CHips" and "Chocolate" already exist in your Orders collection!
    let order1 = await Order.findOne({ item: "CHips" });
    let order2 = await Order.findOne({ item: "Chocolate" });

    if (order1) cust1.orders.push(order1._id);
    if (order2) cust1.orders.push(order2._id);

    let result = await Customer.create(cust1);
    console.log("Saved successfully:", result);
  } catch (error) {
    console.error("Error saving customer:", error);
  }
};
