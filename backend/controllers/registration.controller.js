const bcrypt = require("bcrypt");

const { QueryTypes, UniqueConstraintError } = require("sequelize");

const { sequelize, User, Role } = require("../models");

const getPolicies = async (transaction) => {
  return sequelize.query(
    `
        SELECT DISTINCT ON (tipo)
            id, tipo, version, titulo, contenido
        FROM politicas
        WHERE activa = TRUE
          AND tipo IN ('privacidad', 'terminos')
          AND fecha_publicacion <= NOW()
        ORDER BY tipo, fecha_publicacion DESC, id DESC
        `,
    {
      type: QueryTypes.SELECT,
      transaction,
    },
  );
};

const policies = async (req, res, next) => {
  try {
    const data = await getPolicies();

    return res.json({
      success: true,
      enabled: process.env.ENABLE_PUBLIC_REGISTRATION === "true",
      data,
    });
  } catch (error) {
    next(error);
  }
};

const register = async (req, res, next) => {
  if (process.env.ENABLE_PUBLIC_REGISTRATION !== "true") {
    return res.status(403).json({
      success: false,
      message: "El registro público no está habilitado",
    });
  }

  try {
    const { nombre, correo, password, politicas_aceptadas } = req.body;

    const result = await sequelize.transaction(async (transaction) => {
      const currentPolicies = await getPolicies(transaction);

      if (
        currentPolicies.length !== 2 ||
        !currentPolicies.every((policy) =>
          politicas_aceptadas.includes(policy.id),
        )
      ) {
        return null;
      }

      const role = await Role.findOne({
        where: {
          nombre: "solicitante",
          activo: true,
        },

        transaction,
      });

      if (!role) {
        throw new Error("Rol solicitante no disponible");
      }

      const passwordHash = await bcrypt.hash(password, 12);

      const user = await User.create(
        {
          nombre: nombre.trim(),

          correo: correo.trim().toLowerCase(),

          password_hash: passwordHash,

          rol_id: role.id,

          persona_id: null,

          activo: true,
        },
        {
          transaction,
        },
      );

      for (const policy of currentPolicies) {
        await sequelize.query(
          `
                        INSERT INTO consentimientos (
                            usuario_id,
                            politica_id
                        )
                        VALUES (:usuarioId, :politicaId)
                        `,
          {
            replacements: {
              usuarioId: user.id,
              politicaId: policy.id,
            },

            transaction,
          },
        );
      }

      return {
        id: user.id,
        nombre: user.nombre,
        correo: user.correo,
        rol: "solicitante",
      };
    });

    if (!result) {
      return res.status(400).json({
        success: false,
        message: "Debe aceptar las políticas vigentes",
      });
    }

    return res.status(201).json({
      success: true,
      message: "Cuenta creada correctamente",
      data: result,
    });
  } catch (error) {
    if (error instanceof UniqueConstraintError) {
      return res.status(409).json({
        success: false,
        message: "No fue posible registrar esta cuenta",
      });
    }

    next(error);
  }
};

module.exports = {
  policies,
  register,
};
