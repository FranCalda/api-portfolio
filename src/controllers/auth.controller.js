export const register = (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      message: "Email y password son obligatorios",
    });
  }

  // Por ahora solo probamos que funcione
  return res.status(201).json({
    message: "Usuario registrado correctamente",
    user: {
      email,
    },
  });
};
