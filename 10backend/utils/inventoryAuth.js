import jwt from "jsonwebtoken";
import { getSecret } from "../routes/authRoutes.js";

const inventorySecret = () => `${getSecret()}:inventory`;

export const signInventoryToken = (admin) =>
  jwt.sign(
    { inventoryAdminId: admin.id, email: admin.email },
    inventorySecret(),
    { expiresIn: "8h" },
  );

export const requireInventory = (req, res, next) => {
  const [scheme, token] = (req.headers.authorization || "").split(" ");

  if (scheme !== "Bearer" || !token) {
    return res.status(401).json({ message: "Please sign in first." });
  }

  try {
    req.inventoryAdmin = jwt.verify(token, inventorySecret());
    next();
  } catch {
    return res
      .status(401)
      .json({ message: "Your session has expired. Please sign in again." });
  }
};