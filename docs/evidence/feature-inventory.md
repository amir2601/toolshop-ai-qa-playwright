# Feature Inventory — Practice Software Testing (Toolshop)

**Base URL:** `https://practicesoftwaretesting.com`  
**API Base URL:** `https://api.practicesoftwaretesting.com`  
**OpenAPI Spec:** `docs/evidence/openapi.json` (Toolshop API v5.0.0)

## Page: Home / Product Catalog (`/`)
- **Controls:**
  - Search input (`[data-test="search-query"]`), Search submit (`[data-test="search-submit"]`), Search reset (`[data-test="search-reset"]`)
  - Sort dropdown (`[data-test="sort"]`)
  - Category & Brand filter checkboxes (`[data-test="filters"]`, `[data-test^="category-"]`)
  - Product cards (`[data-test^="product-"]`, `[data-test="product-name"]`)
  - Navigation bar (`nav-home`, `nav-categories`, `nav-hand-tools`, `nav-power-tools`, `nav-other`, `nav-special-tools`, `nav-rentals`, `nav-contact`, `nav-sign-in`, `language-select`)
- **Roles:** Guest, Customer, Admin
- **Screenshot:** `docs/evidence/home-catalog.png`

## Page: Product Detail (`/product/:id`)
- **Fields / Elements:** Product name (`[data-test="product-name"]`), Unit price (`[data-test="unit-price"]`), CO2 rating badge (`[data-test="co2-rating-badge"]`), Description (`[data-test="product-description"]`), Specs table (`[data-test="product-specs"]`)
- **Actions:** Decrease quantity (`[data-test="decrease-quantity"]`), Quantity input (`[data-test="quantity"]`), Increase quantity (`[data-test="increase-quantity"]`), Add to cart (`[data-test="add-to-cart"]`), Add to favorites (`[data-test="add-to-favorites"]`), Add to compare (`[data-test="add-to-compare"]`)
- **Roles:** Guest (view, add to cart, compare), Customer (+ favorites)
- **Screenshot:** `docs/evidence/product-detail.png`

## Page: Login (`/auth/login`)
- **Fields:** Email (`[data-test="email"]`, required), Password (`[data-test="password"]`, required, masked)
- **Actions:** Login (`[data-test="login-submit"]`), Register link (`[data-test="register-link"]`), Forgot password link (`[data-test="forgot-password-link"]`)
- **Messages seen:** `"Invalid email or password"` (`[data-test="login-error"]`) on invalid credentials
- **Roles:** Guest
- **Screenshots:** `docs/evidence/login-page.png`, `docs/evidence/login-error.png`

## Page: Register (`/auth/register`)
- **Fields:** First name (`first-name`), Last name (`last-name`), Date of Birth (`dob`), Country (`country`), Postal code (`postal_code`), House number (`house_number`), Street (`street`), City (`city`), State (`state`), Phone (`phone`), Email (`email`), Password (`password`)
- **Actions:** Register (`[data-test="register-submit"]`)
- **Roles:** Guest
- **Screenshot:** `docs/evidence/register-page.png`

## Page: Contact (`/contact`)
- **Fields:** First name (`first-name`), Last name (`last-name`), Email (`email`), Subject (`subject`), Message (`message`), Attachment (`attachment`)
- **Actions:** Send (`[data-test="contact-submit"]`)
- **Roles:** Guest, Customer
- **Screenshot:** `docs/evidence/contact-page.png`
