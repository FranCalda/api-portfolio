import { Router } from "express";

const router = Router();

router.post("/register", (req, res) => {
  res.json({
    message: "Registro OK",
    body: req.body
  });
});

export default router;
