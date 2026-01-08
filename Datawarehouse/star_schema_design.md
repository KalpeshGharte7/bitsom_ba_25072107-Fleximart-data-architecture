# FlexiMart Data Warehouse Star Schema Design

## Schema Overview

### FACT TABLE: fact_sales
**Grain:** One row per product per order line item  
**Business Process:** Sales transactions

**Measures:**
- quantity_sold
- unit_price
- discount_amount
- total_amount

**Foreign Keys:**
- date_key → dim_date
- product_key → dim_product
- customer_key → dim_customer

---

### DIMENSION: dim_date
Stores calendar attributes for time analysis.

---

### DIMENSION: dim_product
Stores descriptive product information such as category and price.

---

### DIMENSION: dim_customer
Stores customer demographic information.

---

## Design Decisions 

Transaction-level granularity enables detailed analysis and aggregation flexibility. Surrogate keys improve performance and isolate warehouse from source system changes. The schema supports drill-down and roll-up operations across time, product, and customer dimensions.

---

## Sample Data Flow

Source Order → fact_sales record linked via surrogate keys to dimension tables.
