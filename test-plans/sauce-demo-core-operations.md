# Sauce Demo Core User Operations Test Plan

## Application Overview

Sauce Demo (Swag Labs) is a sample online storefront at https://www.saucedemo.com. Users sign in with a published demo account, browse and sort a six-item catalog, view product details, add or remove items from a cart, provide checkout information, review totals, and complete an order. Use standard_user / secret_sauce for the normal authenticated flows. Each scenario starts from a fresh browser context with no prior cart or session state; sign in independently within each test. Success means all listed expected results occur; any missing, incorrect, or out-of-order state is a failure.

## Test Scenarios

### 1. Five core end-user operations

**Seed:** `tests/seed.spec.ts`

#### 1.1. Sign in and access the product catalog

**File:** `tests/sauce-demo/login.spec.ts`

**Steps:**
  1. Starting from a fresh browser context, navigate to https://www.saucedemo.com.
    - expect: The Swag Labs login page loads with Username, Password, and Login controls.
  2. Enter standard_user in Username and secret_sauce in Password, then select Login.
    - expect: The user is redirected to /inventory.html.
    - expect: The Products heading and six product listings are visible.
    - expect: No login error is displayed.

#### 1.2. Browse, sort, and inspect products

**File:** `tests/sauce-demo/browse-products.spec.ts`

**Steps:**
  1. Starting from a fresh browser context, sign in with standard_user / secret_sauce.
    - expect: The product catalog is shown with six listings and the Sort products control.
  2. Select Price (low to high) from Sort products.
    - expect: All six products remain visible and are ordered from lowest to highest price.
  3. Open the Sauce Labs Backpack details from its product listing.
    - expect: The details page shows Sauce Labs Backpack, its product description, the $29.99 price, and an Add to cart control.
  4. Select Back to products.
    - expect: The user returns to the product catalog and the sort control remains available.

#### 1.3. Add and remove an item from the cart

**File:** `tests/sauce-demo/cart.spec.ts`

**Steps:**
  1. Starting from a fresh browser context, sign in with standard_user / secret_sauce and add Sauce Labs Backpack to the cart.
    - expect: The backpack action changes from Add to cart to Remove.
    - expect: The cart badge shows one item.
  2. Open the shopping cart.
    - expect: Your Cart lists Sauce Labs Backpack with quantity 1.
    - expect: Continue Shopping and Checkout controls are available.
  3. Select Remove for Sauce Labs Backpack.
    - expect: The backpack is removed from the cart.
    - expect: The cart is empty and the cart badge no longer shows an item count.

#### 1.4. Validate required checkout information

**File:** `tests/sauce-demo/checkout-validation.spec.ts`

**Steps:**
  1. Starting from a fresh browser context, sign in with standard_user / secret_sauce, add a product, open the cart, and select Checkout.
    - expect: The Checkout: Your Information page shows First Name, Last Name, and Zip/Postal Code fields.
  2. Leave all checkout fields empty and select Continue.
    - expect: The page remains on checkout information.
    - expect: An error identifies First Name as required.
  3. Enter Alex, Taylor, and 10001 in First Name, Last Name, and Zip/Postal Code, then select Continue.
    - expect: The user advances to Checkout: Overview.
    - expect: The selected product remains in the order.

#### 1.5. Review and complete a purchase

**File:** `tests/sauce-demo/complete-purchase.spec.ts`

**Steps:**
  1. Starting from a fresh browser context, sign in with standard_user / secret_sauce, add Sauce Labs Backpack, open the cart, select Checkout, and enter Alex, Taylor, and 10001.
    - expect: Checkout: Overview lists Sauce Labs Backpack.
    - expect: Payment and shipping information, item subtotal, tax, and total are displayed.
  2. Verify the backpack item total is $29.99, tax is $2.40, and total is $32.39; then select Finish.
    - expect: The Checkout: Complete! page displays Thank you for your order! and the dispatch confirmation message.
    - expect: The cart is empty after checkout.
  3. Select Back Home.
    - expect: The product catalog is displayed again.
