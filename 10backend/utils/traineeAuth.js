import jwt from "jsonwebtoken";
import { getSecret } from "../routes/authRoutes.js";

const traineeSecret = () => `${getSecret()}:trainee`;

export const requireTrainee = (req, res, next) => {
  const [scheme, token] = (req.headers.authorization || "").split(" ");

  if (scheme !== "Bearer" || !token) {
    return res.status(401).json({ message: "Please sign in first." });
  }

  try {
    req.trainee = jwt.verify(token, traineeSecret());
    next();
  } catch {
    return res
      .status(401)
      .json({ message: "Your session has expired. Please sign in again." });
  }
};