import { NextResponse } from "next/server";
import mysql from "mysql2/promise";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, subject, message } = body;

    // Validate fields
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: "All fields are required." },
        { status: 400 }
      );
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    // Connect to MySQL local server (via XAMPP)
    // Host: localhost, User: root, Password: "", Database: portfolio_db
    let connection;
    try {
      // Connect to local MySQL server first
      connection = await mysql.createConnection({
        host: "localhost",
        user: "root",
        password: "",
      });

      // Create database if not exists
      await connection.execute("CREATE DATABASE IF NOT EXISTS portfolio_db");
      
      // Select the database
      await connection.query("USE portfolio_db");
    } catch (dbError: any) {
      console.error("Database connection error:", dbError);
      return NextResponse.json(
        { error: "Database Connection Failed. Make sure MySQL is started in XAMPP." },
        { status: 500 }
      );
    }

    // Auto-create 'messages' table if not exists
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS messages (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(100) NOT NULL,
        subject VARCHAR(150) NOT NULL,
        message TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Insert message into table
    await connection.execute(
      "INSERT INTO messages (name, email, subject, message) VALUES (?, ?, ?, ?)",
      [name, email, subject, message]
    );

    await connection.end();

    return NextResponse.json(
      { status: "success", message: "Message saved to MySQL database successfully." },
      { status: 200 }
    );
  } catch (error) {
    console.error("API contact error:", error);
    return NextResponse.json(
      { error: "An internal server error occurred." },
      { status: 500 }
    );
  }
}
