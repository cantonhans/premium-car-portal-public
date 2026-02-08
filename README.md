🏎️ Premium Car Portal - Full Stack Management System
A modern car showroom and inventory management system built with Spring Boot and React. This project features a sleek UI, real-time inventory tracking, test drive scheduling with file-system persistence, and user favorite functionality.

✨ Features
🚗 User Experience
    Elegant Showroom: Responsive grid layout built with Tailwind CSS featuring "Arbitrary Values" for precision design.
    Smart Search & Filter: Real-time fuzzy search by brand/model and categorical filtering.
    Dynamic Detail Pages: High-resolution imagery with technical specifications and price formatting.
    Test Drive Booking: A robust scheduling system with:
        Date Validation: Prevents selection of past dates or today.
        Format Validation: Restricts phone inputs to numeric digits only.
        File Persistence: Bookings are automatically appended to a local ./data/test_drives.txt file.
    User Favorites: Multi-to-multi relationship allowing logged-in users to bookmark vehicles.
    Persistent Favorites: Integrated a centralized Axios interceptor to manage user identity and toggle vehicle bookmarks.

🛠️ Admin Capabilities
    Live Dashboard: Instant statistics on total inventory count and asset valuation.
    Inventory Management: Full CRUD (Create, Read, Update, Delete) suite for vehicle listings.
    Data Persistence: Configured with H2 File-Based mode to ensure data survives server restarts.

🚀 Tech Stack
Frontend:
React 18 (Hooks, Router)
Tailwind CSS (Modern styling)
Axios Interceptors: Centralized API management for error handling and request decoration.

Backend:
Spring Boot 3
Spring Data JPA
H2 Database (Configured for persistent file storage)
Maven (Dependency management)

🛠️ Quick Start
1. Clone the Repository
git clone https://github.com/your-username/your-repo-name.git
cd car-platform-project

2. Backend Setup (Spring Boot)
Ensure JDK 17+ is installed.
Verify a data folder exists in the project root to store the database and logs.

# Navigate to backend folder
./mvnw spring-boot:run

API Base: http://localhost:8080
H2 Console: http://localhost:8080/h2-console (JDBC URL: jdbc:h2:file:./data/sampledb)

3. Frontend Setup (React)
Navigate to the frontend folder.

# Install dependencies
npm install
# Start development server
npm run dev
Access: http://localhost:5173

📂 Project Structure
Plaintext
├── backend/                 # Spring Boot Application
│   ├── src/main/java/.../
│   │   ├── controller/      # API Endpoints (Booking & Favorite Logic)
│   │   ├── entity/          # JPA Entities (Car, User)
│   │   └── repository/      # Data Access Layers
│   └── data/                # Persistent H2 DB files & test_drives.txt
└── frontend/                # React Application
    ├── src/
    │   ├── components/      # UI Components (LoginModal, BookingForm)
    │   ├── pages/           # View Layers (Inventory, CarDetail)
    │   └── App.jsx          # Global Routing & State
📝 Roadmap
[x] Core Vehicle CRUD operations

[x] Responsive Detail Pages with modal interaction

[x] Test Drive system with Date/Phone validation

[x] H2 File-based persistence

[x] User Login & Many-to-Many Favorite logic

[x] Refactor frontend with centralized Axios instance and interceptors.

[x] Implement vehicle "Favorite" toggle logic on Inventory Page.

[ ] Next: User Profile page to display "My Favorites" list

💡 Developer Notes
For testing the User/Favorite features, use the following default credentials:

Username: user
Password: 123456