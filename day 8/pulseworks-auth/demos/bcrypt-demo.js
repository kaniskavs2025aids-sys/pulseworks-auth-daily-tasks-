import bcrypt from "bcrypt";

const password = "hello@123";

async function passwordDemo() {
  // 1. hash the password
  const hashedPassword = await bcrypt.hash(password, 10);
  console.log("Original password : ", password);
  console.log("Hashed password : ", hashedPassword);

  // 2. compare the password
  const isMatch = await bcrypt.compare(
    password, hashedPassword
  );
  console.log("Matched password : ", isMatch);

  // 3. compare the wrong password
  const isWrongMatch = await bcrypt.compare(
    "llsubdbsjf", hashedPassword
  );
  console.log("isWrongMatched password : ", isWrongMatch);
}

passwordDemo();
