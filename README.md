# PELINDO TECH TEST
> This is a React-based and ExpressJS application for managing biodata, with user authentication and role-based access control.

## Getting Started
1. Clone the repository:
   ```bash
   git clone https://github.com/hoyirul/pelindo-tech-test.git
   ```
2. Navigate to the project directory:
   ```bash
   cd pelindo-tech-test
   ```

## Installation
### Backend (ExpressJS)
1. Navigate to the backend directory:
   ```bash
   cd express-be
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `express-be` directory and set the following environment variables:
   ```plaintext
    JWT_SECRET=rahasia_banget
    PORT=5000

    DB_CONN=mysql
    DB_HOST=localhost
    DB_PORT=3306
    DB_USER=root
    DB_PASS=root
    DB_NAME=your_database_name
  ```
4. Run migrations:
   ```bash
   npm run migrate
   ```
5. Run seeding:
   ```bash
   npm run seed
   ```
6. Start the backend server:
   ```bash
   npm run dev
   ```

### Frontend (React)
1. Navigate to the frontend directory:
   ```bash
   cd react-fe
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the frontend server:
   ```bash
   npm start
   ```
4. Open your browser and navigate to `http://localhost:3000`.