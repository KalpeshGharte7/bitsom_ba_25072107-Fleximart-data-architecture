# NoSQL Database Analysis for FlexiMart

## Section A: Limitations of RDBMS 

Relational databases struggle when dealing with highly diverse product attributes. Each new product type requires schema changes, which leads to frequent ALTER TABLE operations and downtime. Products like electronics and clothing have completely different attributes, making normalization complex and inefficient.

Storing nested data such as customer reviews is also challenging in RDBMS. Reviews require additional tables and joins, which negatively impact performance and increase query complexity. Additionally, relational databases scale vertically, making it costly to handle large and rapidly growing product catalogs.

---

## Section B: Benefits of MongoDB 

MongoDB provides a flexible schema that allows products to have different attributes without schema modifications. Each product is stored as a document, making it ideal for diverse catalogs.

Embedded documents enable storing reviews directly inside products, improving read performance and simplifying queries. MongoDB also supports horizontal scaling through sharding, allowing FlexiMart to handle increasing data volumes efficiently.

---

## Section C: Trade-offs 

MongoDB lacks strong ACID guarantees across multiple documents, making it less suitable for complex transactional operations. Additionally, joins are limited compared to relational databases, which can complicate analytical queries requiring relationships across collections.
