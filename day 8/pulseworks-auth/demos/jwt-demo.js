import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

const payload = { id: "123", role: "user" };

const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "1h" });
console.log("Token : ", token);


const decoded = jwt.verify(token, process.env.JWT_SECRET);
console.log("Decoded : ", decoded);

// 3. verify with wrong secret
try {
  jwt.verify(token, "wrong-secret");
} catch (err) {
  console.log("Wrong secret : ", err.message);
}
