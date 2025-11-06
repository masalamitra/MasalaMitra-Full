import { Router } from "express";
const router = Router();

router.get("/", (req, res) => {
  res.json({ message: "Ads route working!" });
});

export default router;
