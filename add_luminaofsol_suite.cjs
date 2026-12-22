const fs = require('fs');

const appPath = './src/App.tsx';
let content = fs.readFileSync(appPath, 'utf8');

// 1. Add import for LuminaofsolMarketIntelligenceSuite
if (!content.includes("import { LuminaofsolMarketIntelligenceSuite }")) {
  content = content.replace(
    "import { LuminaXUnifiedEcosystem2030 } from './components/LuminaXUnifiedEcosystem2030';",
    "import { LuminaXUnifiedEcosystem2030 } from './components/LuminaXUnifiedEcosystem2030';\nimport { LuminaofsolMarketIntelligenceSuite } from './components/LuminaofsolMarketIntelligenceSuite';"
  );
}

// 2. Add recipe into ALL_PRESET_RECIPES at the top of the array
const newRecipe = `  {
    projectName: "Luminaofsol Market Intelligence Suite",
    tagline: "Ecosistemas de decisión financiera bajo soberanía de datos y precisión algorítmica.",
    stack: {
      frontend: "Next.js 14, Tailwind CSS, Framer Motion, WebGL",
      backend: "Rust (Axum), Motor de cálculo concurrente",
      database: "QuestDB (Series temporales de alta frecuencia), PostgreSQL",
      auth: "Zero-Knowledge Proofs (ZKP), Protocolo Identity-Mirror",
      deployment: "Kubernetes auto-gestionado, Despliegue Geodistribuido en Edge"
    },
    features: [
      "Análisis predictivo de apertura de semana mediante algoritmos de regresión de Lumina",
      "Generador de gráficos dinámicos con renderizado WebGL",
      "Filtro de frecuencia de datos configurable para reducir el ruido informativo",
      "Arquitectura de privacidad ética sin almacenamiento de historial de usuario",
      "Monitorización en tiempo real de activos financieros globales"
    ],
    architecture: "Arquitectura orientada a eventos (Event-Driven) con un bus de datos desacoplado. El sistema procesa flujos de mercado como ecos transitorios, eliminando la persistencia de perfiles de usuario mediante una capa de mediación cifrada que actúa como espejo entre el mercado y el usuario.",
    steps: [
      "Despliegue del motor de ingestión de datos de mercado con validación de latencia ultrabaja",
      "Implementación del motor de visualización basado en WebGL para renderizado de activos",
      "Configuración del filtro de frecuencia para permitir al usuario modular la profundidad de datos",
      "Integración de la capa de privacidad ética (Mirror State) para procesar solicitudes sin traza histórica",
      "Validación de resiliencia y pruebas de estrés de los endpoints de datos de mercado"
    ]
  },
`;

const anchor = 'export const ALL_PRESET_RECIPES: TechRecipe[] = [\n';
if (!content.includes('projectName: "Luminaofsol Market Intelligence Suite"')) {
  content = content.replace(anchor, anchor + newRecipe);
}

// 3. Add dynamic component rendering inside the recipe inspector
const renderAnchor = '{(recipe.projectName.toLowerCase().includes("unified ecosystem") || recipe.projectName.toLowerCase().includes("2030 unified")) && (\n                <div className="w-full mb-8">\n                  <LuminaXUnifiedEcosystem2030 />\n                </div>\n              )}';
const newRender = `\n              {recipe.projectName.toLowerCase().includes("luminaofsol") && (
                <div className="w-full mb-8">
                  <LuminaofsolMarketIntelligenceSuite />
                </div>
              )}`;

if (!content.includes('luminaofsol') || !content.includes('<LuminaofsolMarketIntelligenceSuite />')) {
  content = content.replace(renderAnchor, renderAnchor + newRender);
}

fs.writeFileSync(appPath, content, 'utf8');
console.log("Successfully registered Luminaofsol Market Intelligence Suite in App.tsx!");
