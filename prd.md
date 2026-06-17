<USER_REQUEST>
i want to make a website for me help me to build this website according to the prd . I'm giving you the content regarding my project so build along with it , if you have any query first ask me about it , i am providing you all the data in this folder itself , now build the whole architecture with given prd - ( 
  
VRIDDHI PATHOLOGY LABORATORY
CRL Authorized Collection Point
  
PRODUCT REQUIREMENTS DOCUMENT (PRD)
Full-Stack Website — AI Agent Build Handoff
  

Project Name	Vriddhi Pathology Laboratory Website
Version	v1.0 — Initial Build
Document Date	June 2026
Lab Address	Jagdish Saray, Chandauli 232104, Uttar Pradesh
Phone	9026578856
Email	vriddhipathology@gmail.com
Timings	9:00 AM – 8:00 PM, 7 Days a Week
Network	CRL (Central Reference Laboratory) Authorized Collection Point
Tech Stack	React.js (Frontend) + Node.js/Express (Backend) + MongoDB (Database)
Hosting	Vercel (Frontend) + Render (Backend) + MongoDB Atlas (DB) — All Free Tier
Target Users	Patients in Chandauli & surrounding areas of UP
Document Owner	Mohit (Developer)

⚠ This PRD is structured for direct handoff to an AI Coding Agent (e.g. Google AI IDE). Every section contains exact specifications. The agent should read this document top-to-bottom and build accordingly without ambiguity.
 
1. Project Overview
1.1 Business Context
Vriddhi Pathology Laboratory is a CRL (Central Reference Laboratory) Authorized Collection Point located in Chandauli, Uttar Pradesh. The lab currently acquires patients entirely through offline means — walk-ins, phone calls, and printed posters. The goal of this website is to build a complete digital presence that allows patients to discover the lab online, browse all available tests and health packages, book tests digitally, and receive a booking confirmation — all without any phone call required.

The website must mirror the quality experience offered by Dr. Lal PathLabs and Pathkind, adapted to a smaller, local lab context with zero recurring infrastructure cost at launch.
1.2 Core Goals
•	Enable patients to search and browse 100+ blood tests and health packages online
•	Allow patients to book tests with home collection from the website
•	Send WhatsApp-based booking confirmation to the patient (free, no SMS API cost)
•	Provide an Admin Panel for the lab owner to manage tests, prices, packages, and bookings
•	Display active offers and discounts prominently (e.g. 30% off, senior citizen discount)
•	Be fully deployable on zero-cost infrastructure at launch
1.3 Success Metrics
Metric	Target
First online booking received	Within 1 week of launch
Mobile usability	100% responsive on Android phones
Page load time	Under 3 seconds on 4G
Admin panel uptime	99%+ via Render free tier
Test catalog coverage	All 100+ tests from rate list seeded
 
2. Design System & Visual Identity
2.1 Brand Colours
All colours are extracted directly from the lab's printed promotional posters and must be used consistently across the website.

Role	Colour Name	Hex Code	Usage
Primary Background	Deep Navy	#0D2E5A	Navbar, footer, hero section, section headers
Primary Accent	Forest Green	#1A6B3A	Buttons, badges, checkmarks, active states
Highlight Accent	Gold / Yellow	#C8A84B	Offer prices, discount badges, dividers, CTA borders
Page Background	Off White	#F8FAFB	Main page body background
Card Background	Light Gray	#F2F4F7	Test cards, package cards
Danger / Off-badge	Red	#C0392B	Strike-through MRP, error states
Body Text	Dark Charcoal	#1A1A2E	All body copy
White	Pure White	#FFFFFF	Text on dark backgrounds
2.2 Typography
Role	Font Family	Weight	Size
Primary Headings	Poppins (Google Font)	Bold 700	28px – 36px
Subheadings	Poppins	SemiBold 600	18px – 22px
Body Text	Inter (Google Font)	Regular 400	14px – 16px
Price Display	Poppins	Bold 700	20px – 28px
Hindi Text (if any)	Noto Sans Devanagari	Regular 400	14px – 16px
2.3 Component Design Rules
•	Buttons: Rounded corners (border-radius: 8px). Primary = Forest Green background + White text. Secondary = outlined with Navy border.
•	Cards: White background, subtle shadow (box-shadow: 0 2px 12px rgba(0,0,0,0.08)), 12px border-radius.
•	Offer Badges: Gold background (#C8A84B) with Navy text, pill shape. E.g. "30% OFF".
•	MRP Price: Displayed with red strikethrough. Offer price in large green bold.
•	Navbar: Deep Navy background, Gold logo text, white nav links, Green CTA button ("Book Now").
•	Section Dividers: Gold-colored thin horizontal rule (2px, #C8A84B) between major sections.
•	Hero Banner: Full-width, Deep Navy gradient background with Gold headline text.
 
3. Website Pages & Screen Specifications
✅ The agent must build each of the following pages. Each page spec includes: purpose, layout, components, and data requirements.

3.1 Page 1 — Home Page (/)
Purpose
Landing page for first-time visitors. Must build trust immediately and drive patients toward booking a test.
Sections (in order, top to bottom)
1.	Navbar — Logo (Vriddhi + CRL badge), nav links (Home, Tests, Packages, About, Contact), "Book a Test" green CTA button. Sticky on scroll.
2.	Hero Banner — Full-width Deep Navy section. Left side: Big headline "Accurate Reports. Better Health." Subtext with CRL authorization badge. Two CTA buttons: "Book a Test" (green) and "View All Tests" (outlined). Right side: Lab microscope illustration or placeholder image.
3.	Trust Badges Bar — 4 icons in a row: Accurate Results | Reliable Service | Patient Care First | Better Health. Navy background with Gold icon outlines. Same as poster design.
4.	Active Offers Strip — Animated scrolling ticker or a highlighted banner showing current offers: "30% OFF on All Tests | 10% Extra for Senior Citizens (60+) | Free Home Collection*". Gold background, Navy text.
5.	Popular Tests Section — Grid of 8–12 test cards (CBC, HBA1C, Thyroid Profile, Lipid Profile, KFT, LFT, Vitamin D, Vitamin B12, Dengue Combo, Blood Sugar). Each card shows: Test Name, MRP (strikethrough), Offer Price, "Book Now" button.
6.	Health Packages Section — Horizontal scroll or 3-column card grid. Show all packages from Section 6.2. Each card: Package Name, included tests list, MRP, Offer Price, Badge ("Most Popular" / "Best Value"), "Book Now" button.
7.	Why Choose Us Section — 4 feature blocks with icons: CRL Authorized | Advanced Technology | Experienced Pathologist | Online Reports | Safe & Hygienic | Home Collection Available.
8.	How It Works Section — 3-step visual flow: (1) Search Test → (2) Book Online → (3) Home Collection + Report Delivery.
9.	Footer — Lab name, address, phone, email, timings, CRL logo mention. Links to all pages. Copyright notice.
3.2 Page 2 — Tests Catalog (/tests)
Purpose
Allows patients to browse, search, and filter the full list of 100+ available tests.
Components
10.	Search Bar — Prominent at top. Real-time search by test name or test code as user types. Debounced (300ms).
11.	Filter Sidebar / Top Chips — Filter by category: Hematology | Biochemistry | Hormones | Infection | Urine/Stool | Packages | All.
12.	Results Count — "Showing 24 of 112 tests" text.
13.	Test Card Grid — Each test card contains: Test Code (small gray text), Test Name (bold), Sample Type (Blood / Urine / Stool etc.), MRP with strikethrough, Offer Price in green bold, Discount badge, "Book Now" button. 3 columns on desktop, 2 on tablet, 1 on mobile.
14.	Pagination or Infinite Scroll — Load 24 tests per page.
Data Source
All test data is pre-seeded into MongoDB from the provided Excel rate list (100+ tests). The 30% discount is applied globally and displayed as the offer price, with MRP shown struck-through.
3.3 Page 3 — Packages (/packages)
Purpose
Dedicated page for all health package bundles with their included tests and pricing.
Packages to display (7 packages — see Section 6.2 for full data)
•	My CRL Package 1
•	My CRL Package 2
•	Male Health Package
•	Female Health Package
•	Mega Offer Package (mark as "Most Popular")
•	Vriddhi Premium Package (mark as "Best Value Deal")
•	Health Plus Offer
•	Allergy Offer
Each Package Card Layout
15.	Package Name as heading
16.	Gender/target badge if applicable (Male / Female / All)
17.	Full list of included tests as bullet points
18.	MRP in red strikethrough
19.	Offer Price in large green bold
20.	"Book This Package" green button
21.	"Most Popular" gold badge or "Best Value" green badge where applicable
 
3.4 Page 4 — Booking Page (/book)
Purpose
The core conversion page. Patient fills in their details and selects a test or package to book. No payment gateway — only a booking request is submitted. The lab team will arrange home collection after confirmation.
Booking Form Fields
Field	Type	Required	Validation
Patient Name	Text input	Yes	Min 2 chars, max 80 chars
Age	Number input	Yes	Between 1 and 120
Gender	Radio (Male / Female / Other)	Yes	—
Phone Number	Tel input	Yes	10-digit Indian mobile number
Full Address	Textarea	Yes	Min 10 chars — for home collection
Pincode	Text input	Yes	6-digit pincode
Selected Test(s)	Pre-filled or searchable dropdown	Yes	Must select at least one
Preferred Date	Date picker	Yes	Today or future date only
Preferred Time Slot	Dropdown	Yes	9AM–11AM / 11AM–1PM / 1PM–3PM / 3PM–5PM / 5PM–7PM
Additional Notes	Textarea	No	Max 300 chars

Booking Submission Flow
22.	Patient fills form and clicks "Confirm Booking".
23.	Frontend validates all required fields. Shows inline errors if any field is invalid.
24.	On valid submission, POST request is sent to backend API /api/bookings.
25.	Backend saves booking to MongoDB with status: "pending".
26.	Backend generates a WhatsApp confirmation link: https://wa.me/919026578856?text=...pre-filled booking summary...
27.	Backend returns the WhatsApp link in the API response.
28.	Frontend redirects patient to /booking-success page.
29.	On the success page, a button "Send Confirmation via WhatsApp" opens the WhatsApp link automatically. This sends a pre-filled message to the lab's number.
30.	Lab owner sees the WhatsApp message, confirms booking, and arranges collection.

⚠ No SMS API is used. WhatsApp deep-links are completely free. This is how the booking confirmation is handled at zero cost.
3.5 Page 5 — Booking Success (/booking-success)
Simple confirmation page. Shows: Booking ID (auto-generated), Patient Name, Tests booked, Date & Time slot, Lab phone number, and the WhatsApp button. Also shows the lab timings and a note that the team will contact within 2 hours.
3.6 Page 6 — About Page (/about)
Lab story, mission, CRL network description, pathologist info (if provided), lab timings, and a Google Maps embed for the lab location (Jagdish Saray, Chandauli 232104, UP).
3.7 Page 7 — Contact Page (/contact)
Contact form (Name, Phone, Message), lab phone number (click-to-call link), email (mailto link), address, Google Maps embed, WhatsApp chat button.
 
4. Admin Panel Specifications
The Admin Panel is a SEPARATE secure dashboard, not visible to regular users.

4.1 Admin Access
•	URL Route: /admin/login
•	Login: Username + Password (stored as hashed value in MongoDB using bcrypt)
•	Auth Token: JWT (JSON Web Token), expires in 24 hours
•	All admin routes are protected by JWT middleware. If no valid token, redirect to /admin/login
•	Default credentials at first setup: admin / vriddhi@admin123 (must be changed on first login)
4.2 Admin Dashboard Overview
After login, admin sees a summary dashboard with:
•	Total Bookings Today
•	Total Bookings This Month
•	Pending Bookings count (not yet actioned)
•	Total Tests in catalog
•	Active Offers count
•	Quick link buttons: View Bookings | Add New Test | Edit Offers
4.3 Admin Module: Test Management
•	View all tests in a searchable, sortable table
•	Add a new test: Test Code, Test Name, Sample Type, Category, MRP, Custom Offer Price (optional — if blank, 30% off MRP is used automatically)
•	Edit any existing test inline: update name, MRP, offer price, category
•	Delete a test (with confirmation dialog)
•	Bulk import tests via CSV upload (for future use)
•	Toggle a test as "Featured" — featured tests appear on the Home Page popular tests grid
4.4 Admin Module: Package Management
•	View all packages in a table
•	Add new package: Name, Target (Male/Female/All), Included Tests (multiselect from test catalog), MRP, Offer Price, Badge type (Most Popular / Best Value / None), Active/Inactive toggle
•	Edit any package — all fields editable
•	Delete package with confirmation
•	Toggle package visibility (visible/hidden on website without deleting)
4.5 Admin Module: Offer & Discount Management
•	Global Discount Setting: Set a site-wide discount percentage (default 30%). This auto-calculates offer prices for all tests unless a test has a custom offer price.
•	Special Discounts: Toggle on/off: Senior Citizen 10% extra discount, Family (3+ members) 10% discount, Free Home Collection offer
•	Offer Banner Text: Edit the scrolling ticker text shown on the Home page
•	Custom Offers: Add a promotional offer with title, description, validity date — shown as a card on the website
4.6 Admin Module: Booking Management
Column	Description
Booking ID	Auto-generated unique ID (e.g. VPL-2026-0001)
Patient Name	Full name from form
Phone	Click to call directly from admin panel
Tests / Package	What was booked
Date & Time Slot	Preferred collection date and slot
Address	Full address for home collection
Status	Pending / Confirmed / Collected / Completed / Cancelled
Booked At	Timestamp of booking submission
Actions	Update status, View full details, Delete

•	Admin can filter bookings by status, date range, or search by name/phone
•	Admin can update booking status with one click
•	Admin can export bookings as CSV (for records)
 
5. Backend API Specifications
5.1 Base URL Structure
All API routes are prefixed with /api. Frontend communicates with backend via REST.

Backend base URL (Render): https://vriddhi-api.onrender.com
Frontend base URL (Vercel): https://vriddhilab.vercel.app
5.2 API Endpoints — Tests
Method	Endpoint	Auth?	Description
GET	/api/tests	No	Get all tests (supports ?search=, ?category=, ?page=, ?limit=)
GET	/api/tests/:id	No	Get single test by ID
POST	/api/tests	Admin JWT	Create a new test
PUT	/api/tests/:id	Admin JWT	Update a test by ID
DELETE	/api/tests/:id	Admin JWT	Delete a test by ID
5.3 API Endpoints — Packages
Method	Endpoint	Auth?	Description
GET	/api/packages	No	Get all active packages
GET	/api/packages/:id	No	Get single package by ID
POST	/api/packages	Admin JWT	Create a new package
PUT	/api/packages/:id	Admin JWT	Update a package
DELETE	/api/packages/:id	Admin JWT	Delete a package
5.4 API Endpoints — Bookings
Method	Endpoint	Auth?	Description
POST	/api/bookings	No	Submit a new booking (public — patients use this)
GET	/api/bookings	Admin JWT	Get all bookings (admin only, supports filters)
GET	/api/bookings/:id	Admin JWT	Get single booking details
PUT	/api/bookings/:id/status	Admin JWT	Update booking status
DELETE	/api/bookings/:id	Admin JWT	Delete a booking (with confirmation)
GET	/api/bookings/export/csv	Admin JWT	Export all bookings as CSV
5.5 API Endpoints — Auth & Offers
Method	Endpoint	Auth?	Description
POST	/api/auth/login	No	Admin login — returns JWT token
POST	/api/auth/change-password	Admin JWT	Change admin password
GET	/api/offers	No	Get all active offers/discounts settings
PUT	/api/offers	Admin JWT	Update global discount % and active offers
 
6. Database Schema
6.1 Collection: tests
Each document in the tests collection represents one blood/pathology test.

Field	Type	Required	Description
_id	ObjectId	Auto	MongoDB auto-generated ID
testCode	String	Yes	Lab code e.g. H023, C107 (from Excel)
testName	String	Yes	Full test name e.g. COMPLETE BLOOD COUNT (CBC)
category	String	Yes	Hematology / Biochemistry / Hormones / Infection / Urine / Stool / Other
sampleType	String	Yes	Blood / Urine / Stool / Serum / Plasma
mrp	Number	Yes	MRP in INR (from Excel column MRP)
offerPrice	Number	No	Custom offer price. If null, calculate as mrp * 0.70 (30% off)
description	String	No	Optional short description of what this test measures
isFeatured	Boolean	Yes	Default false. True = shown on homepage popular tests
isActive	Boolean	Yes	Default true. False = hidden from website
createdAt	Date	Auto	Timestamp
updatedAt	Date	Auto	Timestamp
6.2 Collection: packages
Health packages are bundles of tests offered at a special price.

Field	Type	Description
_id	ObjectId	Auto ID
name	String	Package name e.g. "Mega Offer Package"
targetGender	String	"Male" / "Female" / "All"
includedTests	Array[String]	Array of test names (denormalized for display speed)
mrp	Number	Original MRP e.g. 7550
offerPrice	Number	Discounted price e.g. 2499
badge	String	"Most Popular" / "Best Value" / "Allergy" / null
isActive	Boolean	Default true
sortOrder	Number	Display order on packages page

Packages Seed Data (from handwritten notes + poster images)
Package Name	Included Tests (Summary)	MRP	Offer Price
My CRL Package 1	CBC, ESR, Fasting Glucose, HBA1C, Thyroid Profile, Lipid Profile, KFT, LFT, Iron Profile, Vitamin D3, Vitamin B12	₹6,000	₹2,250
My CRL Package 2	CBC, ESR, Glucose Fasting, HBA1C, Thyroid Profile, Lipid Profile, KFT, LFT, Vitamin D3, Vitamin B12, Iron Profile	₹6,000	₹2,000
Male Health Package	CBC, HBA1C, Iron, Calcium, KFT, LFT, Lipid Profile, Vitamin B12, Vitamin D3, Transferrin Saturation, Testosterone Total, TIBC	₹6,100	₹2,299
Mega Offer Package	CBC, Glucose Fasting, HBA1C, LFT, KFT, Vitamin B12, Vitamin D Total, CRP-Q, RH Factor, Total IGE, Thyroid Profile, Iron Profile, Lipid Profile	₹7,550	₹2,499
Health Plus Offer	CBC, Glucose Fasting, HBA1C, LFT, KFT, Thyroid Profile, Lipid Profile + Blood Group, Glucose Fasting	₹3,100	₹1,299
Allergy Offer	CBC, Total IGE, Absolute Eosinophil Count	₹1,700	₹899
Vriddhi Premium Package	CBC, Glucose Fasting, HBA1C, Iron, Urea, Creatinine, Uric Acid, Phosphorus, Lipid Profile, Thyroid Profile	₹3,050	₹1,099
Female Package	CBC, Glucose Fasting, HBA1C, Calcium, Thyroid Profile, LFT, KFT, Vitamin B12, Vitamin D Total, Ca125, RA Factor, CRP-Q, Lipid Profile, ESR	₹7,700	₹2,499
 
6.3 Collection: bookings
Field	Type	Description
_id	ObjectId	Auto ID
bookingId	String	Human-readable ID: VPL-YYYY-NNNN (e.g. VPL-2026-0001)
patientName	String	Full name
age	Number	Patient age
gender	String	"Male" / "Female" / "Other"
phone	String	10-digit mobile number
address	String	Full home address for collection
pincode	String	6-digit pincode
selectedTests	Array[Object]	Array of { testId, testName, offerPrice }
preferredDate	Date	Date patient wants collection
preferredSlot	String	"9AM-11AM" / "11AM-1PM" / "1PM-3PM" / "3PM-5PM" / "5PM-7PM"
notes	String	Optional additional notes
totalAmount	Number	Sum of offer prices of all selected tests
status	String	"pending" / "confirmed" / "collected" / "completed" / "cancelled"
whatsappLink	String	Pre-generated WhatsApp link for confirmation
createdAt	Date	Booking submission timestamp
updatedAt	Date	Last status update timestamp
6.4 Collection: settings
A single document storing all global site settings.

Field	Type	Default	Description
globalDiscountPercent	Number	30	Applied to all tests unless overridden
seniorCitizenExtraDiscount	Number	10	Extra % off for 60+ age
familyDiscountPercent	Number	10	For 3+ family members
freeHomeCollection	Boolean	true	Show free home collection badge
offerBannerText	String	30% OFF on all tests...	Scrolling ticker text on homepage
labTimings	String	9:00 AM – 8:00 PM, 7 days	Shown in footer and about page
labPhone	String	9026578856	Shown everywhere, used in WhatsApp link
labEmail	String	vriddhipathology@gmail.com	Shown in contact page
labAddress	String	Jagdish Saray, Chandauli 232104, UP	Shown in footer and about page
 
7. Folder Structure
7.1 Frontend — React (Vite)
vriddhi-frontend/
•	src/
◦	components/ — Navbar.jsx, Footer.jsx, TestCard.jsx, PackageCard.jsx, SearchBar.jsx, BookingForm.jsx, OfferBanner.jsx, LoadingSpinner.jsx
◦	pages/ — Home.jsx, Tests.jsx, Packages.jsx, Book.jsx, BookingSuccess.jsx, About.jsx, Contact.jsx
◦	admin/ — AdminLogin.jsx, AdminDashboard.jsx, TestManager.jsx, PackageManager.jsx, BookingManager.jsx, OfferManager.jsx
◦	hooks/ — useTests.js, usePackages.js, useBookings.js
◦	context/ — AuthContext.jsx (JWT admin auth)
◦	utils/ — api.js (axios base), formatPrice.js, generateWhatsApp.js
◦	styles/ — variables.css (colour tokens), global.css
•	App.jsx — All routes defined here
•	main.jsx — Vite entry point
•	.env — VITE_API_BASE_URL=https://vriddhi-api.onrender.com
7.2 Backend — Node.js + Express
vriddhi-backend/
•	src/
◦	routes/ — testRoutes.js, packageRoutes.js, bookingRoutes.js, authRoutes.js, offerRoutes.js
◦	controllers/ — testController.js, packageController.js, bookingController.js, authController.js, offerController.js
◦	models/ — Test.js, Package.js, Booking.js, Settings.js, Admin.js
◦	middleware/ — authMiddleware.js (JWT verify), errorHandler.js
◦	utils/ — generateBookingId.js, generateWhatsAppLink.js
◦	seed/ — seedTests.js (seeds all 100+ tests from JSON), seedPackages.js, seedSettings.js
•	app.js — Express app setup
•	server.js — Port listen
•	.env — MONGO_URI, JWT_SECRET, PORT, ADMIN_USERNAME, ADMIN_PASSWORD_HASH
 
8. WhatsApp Booking Confirmation Flow
8.1 How it works
Since the lab is a small local business and SMS APIs cost money, the booking confirmation uses a WhatsApp deep link. This is completely free and requires no third-party integration.

WhatsApp Message Format (pre-filled)
New Booking Request - Vriddhi Pathology Lab
Booking ID: VPL-2026-0001
Patient: Ravi Kumar | Age: 35 | Male
Phone: 9876543210
Tests: CBC, Thyroid Profile, HBA1C
Date: 15 June 2026 | Slot: 9AM-11AM
Address: House No. 12, Chandauli - 232104
Total Amount: Rs. 945

Backend utility — generateWhatsAppLink.js
The backend constructs the WhatsApp link as:
const link = `https://wa.me/91${LAB_PHONE}?text=${encodeURIComponent(messageText)}`;
This link is returned in the booking API response. The frontend opens it in a new tab automatically after booking success.
 
9. Notification System
9.1 On-Website Notification Bell
A notification bell icon (🔔) is shown in the Navbar. When the admin publishes a new offer or discount from the Admin Panel, it appears as a notification for website visitors.
•	Notifications are stored in MongoDB (a notifications collection).
•	Frontend polls /api/notifications every 5 minutes for new entries.
•	Unread notifications shown as a red badge count on the bell icon.
•	Clicking the bell shows a dropdown with: offer title, discount %, validity date.
•	Admin can create notifications from the Admin Panel — Offer Manager section.
9.2 PWA Push Notifications (Phase 2 — Optional)
⚠ This is a future enhancement. Not required for v1.0 launch. If the website is converted to a PWA (Progressive Web App) in Phase 2, browser push notifications can be added using the free Web Push API — still zero cost.
 
10. Deployment Plan (Zero Cost)
10.1 Infrastructure
Service	Provider	Free Tier Limits	URL Pattern
Frontend (React)	Vercel	Unlimited deployments, 100GB bandwidth/month	vriddhilab.vercel.app
Backend (Node.js)	Render	750 hours/month free, sleeps after 15min inactivity	vriddhi-api.onrender.com
Database (MongoDB)	MongoDB Atlas	512MB free, M0 cluster	Cloud cluster (connection string in .env)
Image Storage (if any)	Cloudinary	25GB free storage, 25GB bandwidth	res.cloudinary.com/...
Domain	Vercel subdomain	Free forever	vriddhilab.vercel.app
Custom Domain (later)	GoDaddy / Hostinger	Rs. 800–1000/year	vriddhipathology.com

10.2 Environment Variables
Backend (.env)
•	MONGO_URI — MongoDB Atlas connection string
•	JWT_SECRET — Random secret string for signing tokens (e.g. vriddhi_jwt_secret_2026)
•	PORT — 5000 (default for Render)
•	LAB_PHONE — 9026578856
•	NODE_ENV — production
Frontend (.env)
•	VITE_API_BASE_URL — https://vriddhi-api.onrender.com
10.3 Deployment Steps
31.	Push backend code to GitHub repo (vriddhi-backend).
32.	Connect Render to GitHub repo → auto-deploys on every push.
33.	Set all backend .env variables in Render dashboard.
34.	Run seed scripts on first deploy: node src/seed/seedTests.js
35.	Push frontend code to GitHub repo (vriddhi-frontend).
36.	Connect Vercel to GitHub repo → auto-deploys on every push.
37.	Set VITE_API_BASE_URL in Vercel environment settings.
38.	Visit vriddhilab.vercel.app — website is live.
 
11. Test Seed Data (Sample — 20 Tests from Rate List)
The following is a sample of the seed data. The full seed file will contain all 100+ tests from the provided Excel file. The agent must generate the full seedTests.js using all the data from the rate list.

Test Code	Test Name	Category	Sample	MRP (₹)	Offer Price (₹)
H023	Complete Blood Count (CBC)	Hematology	Blood	400	280
H028	ESR	Hematology	Blood	100	70
C101	Glucose Fasting	Biochemistry	Plasma	100	70
C107	HbA1c (Glycosylated Hemoglobin)	Biochemistry	Blood	600	420
P91	Thyroid Profile Total (T3, T4, TSH)	Hormones	Serum	650	455
P64	Lipid Profile	Biochemistry	Serum	600	420
P66	Liver Function Test (LFT)	Biochemistry	Serum	700	490
P60	Kidney Function Test (KFT)	Biochemistry	Serum	700	490
C189	Vitamin D (25-OH)	Vitamins	Serum	1200	840
C180	Vitamin B12	Vitamins	Serum	850	595
P59	Iron Profile (Iron + TIBC + Ferritin)	Biochemistry	Serum	850	595
P1032	Dengue Combo Screen (NS1, IgM, IgG)	Infection	Serum	1200	840
H038	Malaria Parasite Antigen	Infection	Blood	400	280
S070	Widal Test	Infection	Serum	150	105
H001	Urine Routine Examination	Urine	Urine	150	105
H003	Stool Routine Examination	Stool	Stool	200	140
C166	Testosterone Total	Hormones	Serum	700	490
C152	PSA Total (Prostate Specific Antigen)	Hormones	Serum	650	455
C049	CA 125 Cancer Marker	Oncology	Serum	800	560
H015	Blood Group (ABO + Rh Type)	Hematology	Blood	100	70
⚠ AGENT INSTRUCTION: Use ALL tests from the Excel rate list to build the complete seedTests.js file. The above is a 20-test sample for reference only. The full rate list contains 100+ tests.
 
12. Non-Functional Requirements
12.1 Performance
•	Page load time under 3 seconds on a 4G mobile connection
•	Lazy loading for test cards — load 24 per page
•	Images optimized (WebP format where possible)
•	API responses cached for test catalog (5-minute cache) to reduce database calls
12.2 Responsiveness
•	Fully responsive — Mobile First design
•	Breakpoints: Mobile < 768px | Tablet 768px–1024px | Desktop > 1024px
•	Navbar collapses to hamburger menu on mobile
•	Test card grid: 1 col (mobile) → 2 col (tablet) → 3 col (desktop)
•	All forms usable on Android phone screens (minimum 360px width)
12.3 Accessibility
•	All images have alt text
•	Form inputs have associated labels
•	Colour contrast meets WCAG AA standard
•	Keyboard navigation support for all interactive elements
12.4 Security
•	Admin routes protected by JWT middleware
•	Passwords stored as bcrypt hashes (never plain text)
•	Input validation on both frontend (form) and backend (express-validator)
•	Rate limiting on booking API: max 10 bookings per IP per hour (express-rate-limit)
•	CORS configured to allow only the frontend Vercel domain
•	MongoDB connection string never exposed in frontend code
12.5 SEO Basics
•	Each page has a unique <title> and <meta description>
•	Structured data (JSON-LD) for local business on the Home page
•	Sitemap.xml generated for Google indexing
•	Open Graph meta tags for WhatsApp/social sharing previews
 
13. Phase Roadmap
Phase	What to Build	Timeline
Phase 1 — Core (v1.0)	Full website: Homepage, Tests page, Packages page, Booking form, WhatsApp confirmation, Admin Panel (all modules), DB seed with 100+ tests, Deployment on Vercel + Render	Week 1–2
Phase 2 — Enhancements	PWA conversion, push notifications, Google Maps integration, admin export to Excel, booking history page for patients via phone lookup	Week 3–4
Phase 3 — Growth	Custom domain (vriddhipathology.com), Google My Business integration, WhatsApp Business API (if budget available), online report download link from admin	Month 2+

14. Agent Build Instructions
READ THIS SECTION CAREFULLY BEFORE WRITING ANY CODE

39.	Read the entire PRD before starting. Do not skip sections.
40.	Build in this order: (1) Backend models + seed scripts → (2) Backend API routes → (3) Frontend pages → (4) Admin Panel → (5) Deployment config.
41.	Use the exact colour hex codes from Section 2. Do not substitute with generic Bootstrap or Tailwind default colours.
42.	The booking confirmation must use the WhatsApp deep link approach described in Section 8. Do NOT integrate any paid SMS service.
43.	All 100+ tests from the Excel rate list must be included in the seed file. Use Test Code as a unique identifier to avoid duplicates.
44.	The Admin Panel must be completely separate from the public website. All admin routes must require JWT authentication.
45.	The global 30% discount must be calculated dynamically from the globalDiscountPercent setting, not hardcoded. This allows the admin to change it later.
46.	Fonts: Import Poppins and Inter from Google Fonts in the HTML head. Do not use system fonts for headings.
47.	On first backend startup, if no admin user exists in the DB, create one automatically with: username=admin, password=vriddhi@admin123.
48.	The WhatsApp link must use the lab phone number from the Settings collection, not a hardcoded value, so the admin can update it.

✅ The website should feel like a professional diagnostic lab platform — clean, trustworthy, and easy to navigate on a phone. Reference Dr. Lal PathLabs (lalpathlabs.com) for UX inspiration.

— End of Document —
Vriddhi Pathology Laboratory PRD v1.0 | June 2026
)
</USER_REQUEST>
<ADDITIONAL_METADATA>
The current local time is: 2026-06-15T07:52:01+05:30.
</ADDITIONAL_METADATA>
<USER_SETTINGS_CHANGE>
The user changed setting `Model Selection` from None to Claude Sonnet 4.6 (Thinking). No need to comment on this change if the user doesn't ask about it. If reporting what model you are, please use a human readable name instead of the exact string.
</USER_SETTINGS_CHANGE>