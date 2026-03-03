# P3L Cocktails System - Setup Instructions ✨

Welcome to your modern, aesthetic cocktail management system.

## 📂 Project Structure
- **/Backend**: PHP API intended for XAMPP environment.
  - `schema.sql`: Database initialization script.
  - `api/`: The REST API logic (Controllers, Models, Config).
- **/Frontend**: React application built with Vite + Tailwind CSS v4.

---

## 🚀 Getting Started

### 1. Database Setup (XAMPP)
1. Open **XAMPP Control Panel** and start **Apache** and **MySQL**.
2. Go to [http://localhost/phpmyadmin](http://localhost/phpmyadmin).
3. Create a new database named `p3l_cocktails`.
4. Import the `Backend/schema.sql` file into this database.

### 2. Backend Setup
1. Copy the contents of the `Backend/api` folder into your XAMPP `htdocs` directory (e.g., `C:\xampp\htdocs\api`).
2. Ensure `.env` or the config in `Database.php` matches your local MySQL credentials (default is `root` with no password).
3. Test the API by visiting [http://localhost/api/cocktails](http://localhost/api/cocktails).

### 3. Frontend Setup
1. Navigate to the `Frontend` directory:
   ```bash
   cd Frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open your browser and navigate to the address shown (usually `http://localhost:5173`).

---

## 🎨 Key Features
- **Dual Themes**: Switch between "Soft Aesthetic" (light) and "Modern Café" (dark) in the Profile section.
- **Micro-interactions**: Powered by Framer Motion for a premium feel.
- **Menu Builder**: Step-based flow for creating curated cocktail menus.
- **CocktailDB Integration**: Live search and discovery from the world's largest cocktail database.
- **PWA Ready**: Optimized for mobile-first experience.

---

*Crafted with care by P3L Developers.*
