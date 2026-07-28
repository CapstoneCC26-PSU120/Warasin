require("dotenv").config();
const pool = require("../src/db");

async function fixTypo() {
  // Perbaiki typo: "Statistis Ahli Madya" -> "Statistisi Ahli Madya"
  await pool.query(
    "UPDATE users SET divisi = $1 WHERE divisi = $2",
    ["Statistisi Ahli Madya", "Statistis Ahli Madya"]
  );

  // Verifikasi hasil
  const { rows } = await pool.query(
    "SELECT id, username, divisi FROM users WHERE divisi LIKE $1",
    ["%Statistisi Ahli Madya%"]
  );
  console.log("User yang sudah diperbaiki:", rows);
  await pool.end();
}

fixTypo().catch((err) => {
  console.error(err);
  process.exit(1);
});
