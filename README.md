🏎️ Premium Car Portal - Full Stack Management System
A professional-grade car showroom and inventory management ecosystem. This project features a high-end UI, secure role-based access, real-time analytics, and persistent user data.

✨ Features
🚗 User Experience
Elegant Showroom: Responsive grid layout built with Tailwind CSS featuring "Arbitrary Values" for precision design.
Secure Authentication: Custom Login system with localStorage persistence and automatic session synchronization across components.
User Favorites ❤️: Multi-to-multi relationship allowing users to bookmark vehicles.
Personalized Collection: A dedicated "My Favorites" page to view and manage bookmarked cars.
Test Drive Booking:
    Validation: Prevents past-date selection and enforces numeric-only phone formats.
    Persistence: Bookings are appended to ./data/test_drives.txt for record-keeping.

🛠️ Admin & Security
Role-Based Access Control (RBAC): Distinct permissions for USER and ADMIN roles.
Route Guarding: Protected routes using a ProtectedRoute component to intercept unauthorized access.
Live Dashboard: Real-time inventory metrics including total unit count and total asset valuation.
Inventory Suite: Secure CRUD operations (Create, Read, Update, Delete) accessible only to authenticated Admins.

🛠️ Tech Stack
Frontend:
React 18: Hooks (useState, useEffect), Router v6, and Outlet for nested layouts.
Tailwind CSS: Modern utility-first styling with custom rounded-4xl aesthetics.
Axios Interceptors: Centralized API management for handling authentication states and error responses.

Backend:
Spring Boot 3: RESTful API architecture.
Spring Data JPA: Complex Many-to-Many mapping for Users and Favorite cars.
H2 Database: Persistent file-based mode (jdbc:h2:file:./data/sampledb).
Initial Data: Automatic schema and data seeding via data.sql.

🚀 Quick Start
1. Backend Setup
Ensure JDK 17+ is installed.

Check src/main/resources/application.properties to ensure the H2 file path is correct.

Run the application:
./mvnw spring-boot:run

API Base: http://localhost:8080

H2 Console: http://localhost:8080/h2-console

2. Frontend Setup
Navigate to the frontend folder.
Install dependencies and start:

npm install
npm run dev

Access: http://localhost:5173

📂 Project Structure
Plaintext
├── backend/                  # Spring Boot Application
│   ├── src/main/java/.../
│   │   ├── controller/       # Auth, Car, and Favorite Controllers
│   │   ├── entity/           # User & Car Entities (Many-to-Many)
│   │   └── repository/
│   │   └── service/
│   └── data/                 # Persistent H2 files & test_drives.txt
└── frontend/                 # React Application
    ├── src/
    │   ├── components/       # Navbar, ProtectedRoute, BookingForm
    │   ├── pages/            # Inventory, CarDetail, LoginPage, FavoritesPage, AdminPage
    │   └── api/              # axiosInstance.js (The "Command Center")

📝 Roadmap
[x] Core Vehicle CRUD operations

[x] Test Drive system with Date/Phone validation

[x] User Login & Role-Based logic (USER/ADMIN)

[x] Centralized Axios Interceptor for Auth handling

[x] ProtectedRoute implementation for secure navigation

[x] "My Favorites" personalized page

[ ] Implement JWT (JSON Web Token) for stateless backend security

[ ] Image upload integration (AWS S3 or Cloudinary)

💡 Developer Access (Test Credentials)
User:
Username: alice
Password: al123456ice

ADMIN:
Username: admin
Password: admin123ad
