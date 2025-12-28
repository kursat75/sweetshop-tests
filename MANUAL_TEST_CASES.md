# Manual Test Cases - Sweet Shop

Features selected:
- Navigation (Sweets/About/Login/Basket)
- Product cards and Add to Basket
- Basket behavior (count, empty, checkout validation)

ID: TC-01
Title: Navigate to About page from navbar
Category: Positive
Description: User can open the About page using the navbar.
Steps:
1) Open the home page.
2) Click About in the navbar.
3) Observe the page content.
Expected Result: URL contains /about and the heading "Sweet Shop Project" is visible.
Pass/Fail Criteria: Pass if URL and heading match; Fail otherwise.
Why this test?: Core navigation must work on all pages.

ID: TC-02
Title: Login with valid credentials
Category: Positive
Description: User can login with valid email and password.
Steps:
1) Go to /login.
2) Enter email: test@user.com
3) Enter password: qwerty
4) Click Login.
Expected Result: Account page opens and "Your Account" is visible.
Pass/Fail Criteria: Pass if account page is shown; Fail otherwise.
Why this test?: Valid login is a primary user flow.

ID: TC-03
Title: Add a product to basket from Sweets page
Category: Positive
Description: User can add a product to the basket.
Steps:
1) Go to /sweets.
2) Click "Add to Basket" on the first product.
3) Observe the basket count in the navbar.
Expected Result: Basket count increases to 1.
Pass/Fail Criteria: Pass if count is 1; Fail otherwise.
Why this test?: Adds the core shopping action.

ID: TC-04
Title: Block login with invalid email format
Category: Negative
Description: Invalid email format should not allow login.
Steps:
1) Go to /login.
2) Enter email: invalid
3) Enter password: qwerty
4) Click Login.
Expected Result: "Please enter a valid email address." is shown, and user stays on login page.
Pass/Fail Criteria: Pass if error is shown and URL stays on /login; Fail otherwise.
Why this test?: Input validation prevents bad data.

ID: TC-05
Title: Checkout form blocks empty required fields
Category: Negative
Description: Empty checkout form should not submit.
Steps:
1) Add one product to basket.
2) Go to /basket.
3) Click "Continue to checkout" without filling required fields.
Expected Result: Required field validation messages appear.
Pass/Fail Criteria: Pass if validation messages are shown; Fail otherwise.
Why this test?: Prevents incomplete orders.

ID: TC-06
Title: Empty basket when already empty
Category: Boundary
Description: Empty basket action should not break when count is zero.
Steps:
1) Go to /basket with no items.
2) Click "Empty Basket".
3) Check basket count.
Expected Result: Count stays at 0 and no error appears.
Pass/Fail Criteria: Pass if count remains 0; Fail otherwise.
Why this test?: Validates lower bound of basket count.

ID: TC-07
Title: Add all products to basket
Category: Boundary
Description: User can add all items without errors.
Steps:
1) Go to /sweets.
2) Click "Add to Basket" on all products (16 items).
3) Open /basket.
Expected Result: Basket count shows 16 and items are listed.
Pass/Fail Criteria: Pass if count is 16 and items appear; Fail otherwise.
Why this test?: Validates upper bound behavior in list.

ID: TC-08
Title: Navbar visibility and consistency
Category: Usability
Description: Navbar links are visible on main pages.
Steps:
1) Open home page, /sweets, /about, /login.
2) Check that Sweets, About, Login, Basket links are visible.
Expected Result: All nav links are visible on each page.
Pass/Fail Criteria: Pass if all links are visible on all pages; Fail otherwise.
Why this test?: Users need consistent navigation.

ID: TC-09
Title: Basket count updates immediately
Category: Usability
Description: User gets instant feedback after adding a product.
Steps:
1) Go to /sweets.
2) Click "Add to Basket" once.
3) Observe basket count within 1 second.
Expected Result: Basket count increments without page refresh.
Pass/Fail Criteria: Pass if count updates quickly; Fail otherwise.
Why this test?: Fast feedback improves usability.

ID: TC-10
Title: Prevent script injection in login field
Category: Security
Description: Script input should not execute.
Steps:
1) Go to /login.
2) Enter email: <script>alert(1)</script>
3) Enter password: x
4) Click Login.
Expected Result: No alert executes and email validation error is shown.
Pass/Fail Criteria: Pass if no alert appears and error is shown; Fail otherwise.
Why this test?: Protects against basic XSS.
