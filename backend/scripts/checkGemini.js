require("dotenv").config({ quiet: true });

async function checkGemini() {
  try {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      throw new Error("GEMINI_API_KEY no configurada");
    }

    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models?pageSize=100",
      {
        headers: {
          "x-goog-api-key": apiKey,
        },
        signal: AbortSignal.timeout(15000),
      },
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("HTTP:", response.status);
      console.error("Error:", data.error?.status);
      process.exitCode = 1;
      return;
    }

    console.log("\nModelos disponibles para generateContent:\n");

    const models = (data.models || []).filter((model) =>
      model.supportedGenerationMethods?.includes("generateContent"),
    );

    for (const model of models) {
      console.log(model.name.replace(/^models\//, ""));
    }

    console.log("\nModelo configurado actualmente:");
    console.log(process.env.GEMINI_MODEL);

    if (data.nextPageToken) {
      console.log("\nExisten más modelos en páginas adicionales.");
    }
  } catch (error) {
    console.error("Error:", error.message);
    process.exitCode = 1;
  }
}

checkGemini();
