import express from "express";
import cookieParser from "cookie-parser";

const app = express();
app.use(cookieParser());

app.get("/set", (req, res) => {
  res.cookie("demo", "hello", { httpOnly: true, maxAge: 60 * 1000 });
  res.send("Cookie set");
});

app.get("/read", (req, res) => {
  res.json({ cookies: req.cookies });
});

app.get("/clear", (req, res) => {
  res.clearCookie("demo");
  res.send("Cookie cleared");
});

app.listen(4000, () => console.log("Cookie demo on http://localhost:4000"));
