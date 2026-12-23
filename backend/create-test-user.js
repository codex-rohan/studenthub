const readline = require("readline");
const bcrypt = require("bcryptjs");
const db = require("./db");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

function ask(question) {
    return new Promise((resolve) => {
        rl.question(question, resolve);
    });
}

async function createStudent() {
    try {
        const fullName = await ask("Student name: ");
        const loginId = await ask("Student login ID: ");
        const email = await ask("Student email: ");
        const password = await ask("Student password: ");

        const passwordHash = await bcrypt.hash(password, 10);

        const sql = `
      INSERT INTO users
      (full_name, login_id, email, password_hash, role)
      VALUES (?, ?, ?, ?, 'STUDENT')
    `;

        db.query(
            sql,
            [fullName, loginId, email, passwordHash],
            (error, result) => {
                if (error) {
                    console.error("Account creation failed:", error.message);
                } else {
                    console.log("Student account created successfully!");
                    console.log("Student ID:", result.insertId);
                }

                rl.close();
                db.end();
            }
        );
    } catch (error) {
        console.error(error);
        rl.close();
        db.end();
    }
}

createStudent();