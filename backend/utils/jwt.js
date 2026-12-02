const jwt = require("jsonwebtoken");

const getSecret = () => {
  const secret = process.env.JWT_SECRET;

  if (!secret || secret.length < 32) {
    throw new Error("JWT_SECRET no configurado correctamente");
  }

  return secret;
};

const generateToken = (user) => {
  return jwt.sign(
    {
      sub: String(user.id),
      ver: user.token_version,
    },
    getSecret(),
    {
      algorithm: "HS256",
      expiresIn: process.env.JWT_EXPIRES_IN || "8h",
      issuer: "sig-zmt",
      audience: "sig-zmt-web",
    },
  );
};

const verifyToken = (token) => {
  return jwt.verify(token, getSecret(), {
    algorithms: ["HS256"],
    issuer: "sig-zmt",
    audience: "sig-zmt-web",
  });
};

module.exports = {
  generateToken,
  verifyToken,
};
