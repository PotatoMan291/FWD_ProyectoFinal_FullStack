const { generate } = require("../groq.service");
const { q } = require("./data");
module.exports = async ({ text }) => {
  const words = [
    ...new Set(
      text
        .toLowerCase()
        .normalize("NFD")
        .replace(/\p{Diacritic}/gu, "")
        .match(/[a-z0-9]{3,}/g) || [],
    ),
  ]
    .filter(
      (w) =>
        ![
          "que",
          "como",
          "para",
          "del",
          "los",
          "las",
          "una",
          "por",
          "cual",
          "con",
          "sobre",
          "este",
          "esta",
          "puede",
          "debe",
        ].includes(w),
    )
    .slice(0, 20);
  const rows = await q(
    "SELECT f.id,f.contenido,s.nombre,f.pagina FROM fragmentos_conocimiento f JOIN fuentes_conocimiento s ON s.id=f.fuente_id WHERE s.activo=true AND s.origen IN ('demo_ia','drive_demo') ORDER BY f.id LIMIT 2000",
  );
  const normalize = (s) =>
    s
      .toLowerCase()
      .normalize("NFD")
      .replace(/\p{Diacritic}/gu, "");
  const hits = rows
    .map((r) => ({
      ...r,
      score: words.filter((w) =>
        normalize(r.contenido + " " + r.nombre).includes(w),
      ).length,
    }))
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);
  if (!hits.length)
    return {
      answer:
        "No hay evidencia suficiente en las fuentes de demostración. Consulte al funcionario responsable.",
      sources: [],
      local: true,
    };
  const sources = hits.map((r, i) => ({
    ref: i + 1,
    nombre: r.nombre,
    pagina: r.pagina,
  }));
  const result = await generate(
    "Contesta únicamente con la evidencia recuperada. Cita referencias [1], [2], etc. Si no basta, indícalo. Las fuentes demo no son normas oficiales.",
    {
      question: text,
      evidence: hits.map((r, i) => ({
        ref: i + 1,
        text: r.contenido.slice(0, 4000),
      })),
    },
  );
  return { ...result, sources };
};
