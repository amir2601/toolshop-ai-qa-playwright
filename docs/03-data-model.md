# Data Flow Diagrams & Entity-Relationship Model — Toolshop

## 1. Level-0 DFD (Context Level)
```mermaid
flowchart LR
    Guest["Guest / Customer"] -->|"Search, Browse, Cart, Checkout, Contact"| Sys(("0.0\nToolshop System"))
    Sys -->|"Product Catalog, Cart Totals, Invoices, Auth Errors"| Guest
    Admin["Admin"] -->|"Manage Catalog, Users, Messages, Reports"| Sys
    Sys -->|"Sales Reports, Order Statuses"| Admin
```

## 2. Level-1 DFD (Core Customer & API Processes)
```mermaid
flowchart TD
    User["Customer / Guest"] -->|"1. Credentials / Profile"| P1(("1.0\nAuth & User\nManagement"))
    P1 <-->|"Read/Write User"| DS1[("D1: Users")]

    User -->|"2. Search / Filter / Sort"| P2(("2.0\nCatalog &\nProduct Search"))
    P2 <-->|"Query Products, Categories, Brands"| DS2[("D2: Products &\nCategories")]

    User -->|"3. Add / Update / Remove"| P3(("3.0\nShopping Cart\nManagement"))
    P3 <-->|"Read/Write Cart & Items"| DS3[("D3: Carts &\nCart Items")]
    P3 -->|"Check Stock & Price"| DS2

    User -->|"4. Billing & Payment"| P4(("4.0\nCheckout &\nInvoicing"))
    P4 -->|"Read Cart"| DS3
    P4 <-->|"Create Invoice & Number"| DS4[("D4: Invoices &\nInvoice Items")]

    User -->|"5. Favorite / Message"| P5(("5.0\nFavorites &\nContact Messages"))
    P5 <-->|"Save/Delete Favorites"| DS5[("D5: Favorites &\nMessages")]
```

## 3. Entity-Relationship Diagram (ERD)
```mermaid
erDiagram
    USER ||--o{ INVOICE : places
    USER ||--o{ FAVORITE : saves
    USER ||--o{ MESSAGE : sends
    PRODUCT ||--o{ FAVORITE : "is_favorited_in"
    PRODUCT ||--o{ PRODUCT_SPEC : has
    CATEGORY ||--o{ PRODUCT : classifies
    BRAND ||--o{ PRODUCT : manufactures
    CART ||--o{ CART_ITEM : contains
    PRODUCT ||--o{ CART_ITEM : "added_to"
    INVOICE ||--o{ INVOICE_ITEM : contains
    PRODUCT ||--o{ INVOICE_ITEM : "purchased_in"

    USER {
        string id PK
        string first_name
        string last_name
        string email UK
        string password_hash
        date dob
        string role
    }
    PRODUCT {
        string id PK
        string name
        decimal price
        int stock
        boolean is_rental
        string brand_id FK
        string category_id FK
    }
    CATEGORY {
        string id PK
        string name
        string slug UK
        string parent_id FK
    }
    BRAND {
        string id PK
        string name
        string slug UK
    }
    CART {
        string id PK
        decimal additional_discount_percentage
        timestamp created_at
    }
    CART_ITEM {
        string id PK
        string cart_id FK
        string product_id FK
        int quantity
    }
    INVOICE {
        string id PK
        string user_id FK
        string invoice_number UK
        decimal total
        string status
        string payment_method
    }
    FAVORITE {
        string id PK
        string user_id FK
        string product_id FK
    }
```

## 4. Data-Model Test Ideas (10 Concrete Checks)
1. **Unique Email Constraint (`USER.email`):** Registering two users with the same email must fail with `422` (`FR-AUTH-02`).
2. **Cart-to-Product Referential Integrity (`CART_ITEM.product_id`):** Adding a nonexistent `product_id` to `POST /carts/{id}` must return `404`/`422`, not `500` (`API-07`).
3. **Quantity Positive Integer (`CART_ITEM.quantity`):** Updating `PUT /carts/{cartId}/product/quantity` with `0` or `-5` must be rejected or remove the item cleanly (`FR-PROD-04`).
4. **Cart Total Calculation:** Cart total must equal $\sum (\text{unit\_price} \times \text{quantity})$ across multiple distinct items (`FR-CART-02`).
5. **Cascade Delete on Cart (`DELETE /carts/{cartId}`):** Deleting a cart must make subsequent `GET /carts/{cartId}` return `404` (`API-07`).
6. **Duplicate Favorite Prevention (`FAVORITE`):** Adding the same `product_id` twice for the same user should not create duplicate favorite entries (`FR-ACC-01`).
7. **User-Scoped Invoice Isolation (`INVOICE.user_id`):** `GET /invoices` as User A must never return invoices where `user_id` belongs to User B (`API-10`).
8. **Guest Invoice Null `user_id` (`POST /invoices/guest`):** Guest checkout must create an invoice without requiring a `USER` record (`FR-CHK-04`).
9. **Category Hierarchy (`CATEGORY.parent_id`):** `GET /categories/tree` must nest subcategories under their parent `category_id` (`API-06`).
10. **Product Spec Units (`PRODUCT_SPEC`):** Retrieving `/products/{id}/specs` must return consistent `name`, `value`, and `unit` fields (`FR-PROD-02`).
