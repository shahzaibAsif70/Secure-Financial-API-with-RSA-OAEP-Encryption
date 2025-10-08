require("dotenv").config({ path: '/home/cicd/fa-marillion-backend/.env' }); // Load .env variables if available

module.exports = {
  apps: [
    {
      name: "mobaraza", // Unique name for your app
      script: "nx", // Main entry script
      args: "serve", // Arguments to pass to the script
      cwd: process.cwd(), // Set working directory to the root
      watch: false, // Avoid watching files for production
      autorestart: true, // Auto-restart on crashes
      instances: 1, // Single instance
      exec_mode: "fork", // Fork mode for single instance
      env: {
        EMAIL_USER: process.env.EMAIL_USER,
        EMAIL_PASS: process.env.EMAIL_PASS,
        DATABASE_URL: process.env.DATABASE_URL,
        COOKIE_NAME: process.env.COOKIE_NAME,
        JWT_SECRET: process.env.JWT_SECRET,
        COOKIE_SECRET: process.env.COOKIE_SECRET,
      },
    },
  ],
};
