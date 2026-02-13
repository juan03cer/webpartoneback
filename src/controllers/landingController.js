const Landing = require("../models/Landing");

exports.landing = (req, res) => {
  // Endpoint de prueba
  res.json({ ok: true, message: "API landing funcionando" });
};

exports.registrarLanding = async (req, res) => {
  try {
    const { nombre, email, descripcion } = req.body;

    // Validación mínima (Sequelize también valida email)
    if (!email) {
      return res.status(400).json({ ok: false, message: "El email es obligatorio" });
    }

    const landing = await Landing.create({ nombre, email, descripcion });

    return res.status(201).json({
      ok: true,
      message: "Registro guardado",
      landing,
    });
  } catch (error) {
    return res.status(400).json({
      ok: false,
      message: "Error al registrar",
      error: error.message,
    });
  }
};
