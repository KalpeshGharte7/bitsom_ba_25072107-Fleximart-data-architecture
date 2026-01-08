# FlexiMart Database Schema Documentation

## Entity-Relationship Description

### ENTITY: customers
**Purpose:**  
Stores customer personal and registration information.

**Attributes:**
- customer_id (PK): Unique auto-incremented customer identifier
- first_name: Customer first name
- last_name: Customer last name
- email: Unique email address
- phone: Standardized phone number
- city: Customer city
- registration_date: Date of registration

**Relationships:**
- One customer can place many orders (1:M with orders)

---

### ENTITY: products
**Purpose:**  
Stores product catalog information.

**Attributes:**
- product_id (PK): Unique product identifier
- product_name: Name of product
- category: Standardized product category
- price: Product price
- stock_quantity: Available inventory

**Relationships:**
- One product can appear in many order_items (1:M)

---

### ENTITY: orders
**Purpose:**  
Stores order-level transaction details.

**Attributes:**
- order_id (PK): Unique order identifier
- customer_id (FK): Links order to customer
- order_date: Date of order
- total_amount: Total order value
- status: Order status

**Relationships:**
- One order belongs to one customer
- One order can have many order_items

---

### ENTITY: order_items
**Purpose:**  
Stores line-item details for each order.

**Attributes:**
- order_item_id (PK): Unique line item ID
- order_id (FK): Associated order
- product_id (FK): Purchased product
- quantity: Quantity purchased
- unit_price: Price per unit
- subtotal: quantity × unit_price

---

## Normalization Explanation (3NF)

The FlexiMart database schema is designed following Third Normal Form (3NF) principles to ensure data integrity and eliminate redundancy. Each table represents a single entity with atomic attributes. All non-key attributes depend solely on the primary key and not on other non-key attributes.

In the customers table, attributes such as name, email, and phone depend only on customer_id, eliminating partial or transitive dependencies. Similarly, product attributes such as category and price depend only on product_id.

The orders table stores order-specific data and references customers using a foreign key, avoiding duplication of customer data across orders. The order_items table resolves the many-to-many relationship between orders and products while storing transactional measures.

This design prevents update anomalies (e.g., changing customer email in multiple places), insert anomalies (e.g., adding products without orders), and delete anomalies (e.g., removing an order without losing product data).

-