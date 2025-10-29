// controllers/authController.js
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const users = [];

// Register
export const register = async (req, res) => {
  const { name, email, password, role } = req.body;
  const existingUser = users.find(u => u.email === email);
  if (existingUser) return res.status(400).json({ error: "Email already registered" });

  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = { id: Date.now().toString(), name, email, role, password: hashedPassword };
  users.push(newUser);

  const token = jwt.sign({ id: newUser.id, role }, process.env.JWT_SECRET, { expiresIn: "1h" });
  res.status(201).json({ token, user: newUser });
};

// Login
export const login = async (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email);
  if (!user) return res.status(401).json({ error: "Invalid email or password" });

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.status(401).json({ error: "Invalid email or password" });

  const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "1h" });
  res.json({ token, user });
};

export default { register, login };
