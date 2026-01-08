use fleximart_nosql

// LOAD DATA
db.products.insertMany(require('./products_catalog.json'))

// BASIC QUERY
db.products.find(
  { category: "Electronics", price: { $lt: 50000 } },
  { name: 1, price: 1, stock: 1 }
)

// AVG RATING >= 4
db.products.aggregate([
  { $unwind: "$reviews" },
  { $group: { _id: "$name", avg_rating: { $avg: "$reviews.rating" } } },
  { $match: { avg_rating: { $gte: 4 } } }
])

// ADD REVIEW
db.products.updateOne(
  { product_id: "ELEC001" },
  { $push: { reviews: { user: "U999", rating: 4, comment: "Good value", date: new Date() } } }
)

// AVG PRICE BY CATEGORY
db.products.aggregate([
  { $group: { _id: "$category", avg_price: { $avg: "$price" }, product_count: { $sum: 1 } } },
  { $sort: { avg_price: -1 } }
])
