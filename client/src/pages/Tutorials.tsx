import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface Tutorial {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  progress: number;
  completed: boolean;
}

interface TutorialSection {
  id: string;
  title: string;
  content: string;
  examples: string[];
  keyPoints: string[];
}

const tutorials: Tutorial[] = [
  {
    id: "macroentorno",
    title: "Macroentorno",
    description: "Factores externos de gran escala que afectan todas las organizaciones",
    icon: "🌍",
    color: "from-blue-600 to-blue-400",
    progress: 0,
    completed: false,
  },
  {
    id: "mesoentorno",
    title: "Mesoentorno",
    description: "Fuerzas competitivas del sector específico de la industria",
    icon: "🏢",
    color: "from-cyan-600 to-cyan-400",
    progress: 0,
    completed: false,
  },
  {
    id: "microentorno",
    title: "Microentorno",
    description: "Factores internos y relaciones directas de la empresa",
    icon: "🎯",
    color: "from-teal-600 to-teal-400",
    progress: 0,
    completed: false,
  },
];

const macroentornoContent: TutorialSection[] = [
  {
    id: "definicion",
    title: "Definición y Características",
    content: "El macroentorno representa el conjunto de factores externos de gran escala que afectan a todas las organizaciones en una industria o sector. Estos factores están fuera del control directo de la empresa y generan oportunidades o amenazas para el negocio. Se caracteriza por ser amplio, dinámico e impredecible.",
    examples: [
      "Crisis económica que reduce el consumo",
      "Aumento de salarios que incrementa poder adquisitivo",
      "Nuevas leyes de protección de datos",
      "Preferencia creciente por productos sostenibles",
    ],
    keyPoints: [
      "Factores fuera del control directo",
      "Afecta a todas las organizaciones del sector",
      "Dinámico e impredecible",
      "Crea oportunidades y amenazas",
    ],
  },
  {
    id: "pestel",
    title: "Análisis PESTEL",
    content: "El análisis PESTEL es una herramienta que organiza el macroentorno en seis dimensiones clave. Permite identificar sistemáticamente los factores externos que pueden afectar la estrategia empresarial.",
    examples: [
      "Político: Cambios en gobiernos, regulaciones, estabilidad política",
      "Económico: Inflación, desempleo, tasas de interés, PIB",
      "Social: Cambios demográficos, valores, estilos de vida",
      "Tecnológico: Innovaciones, IA, transformación digital",
      "Ecológico: Cambio climático, recursos naturales, sostenibilidad",
      "Legal: Leyes, regulaciones, cumplimiento normativo",
    ],
    keyPoints: [
      "Análisis sistemático de 6 dimensiones",
      "Identifica oportunidades y amenazas",
      "Facilita la planificación estratégica",
      "Aplicable a cualquier industria",
    ],
  },
  {
    id: "componentes",
    title: "Componentes Principales",
    content: "Los componentes del macroentorno incluyen factores económicos, políticos, socioculturales, tecnológicos, ecológicos y legales. Cada uno de estos elementos puede impactar significativamente en el desempeño empresarial.",
    examples: [
      "Económico: Fluctuaciones de tipos de cambio, inflación",
      "Político: Cambios de gobierno, políticas comerciales",
      "Sociocultural: Envejecimiento poblacional, cambios de valores",
      "Tecnológico: Auge del comercio electrónico, IA",
      "Ecológico: Escasez de agua, demanda de productos eco-friendly",
      "Legal: Regulaciones ambientales, protección de datos",
    ],
    keyPoints: [
      "Cada componente tiene impacto diferenciado",
      "Interconexión entre factores",
      "Requiere monitoreo continuo",
      "Influye en estrategia empresarial",
    ],
  },
];

const mesoentornoContent: TutorialSection[] = [
  {
    id: "definicion",
    title: "Definición y Características",
    content: "El mesoentorno, también conocido como entorno sectorial o competitivo, representa el conjunto de actores y fuerzas que operan en la industria específica donde compite la empresa. Es más específico que el macroentorno y está parcialmente bajo el control de la empresa.",
    examples: [
      "Competidores directos en el mercado",
      "Proveedores de materias primas",
      "Clientes y distribuidores",
      "Productos sustitutos",
      "Nuevos competidores potenciales",
    ],
    keyPoints: [
      "Específico del sector industrial",
      "Parcialmente bajo control empresarial",
      "Incluye competidores y proveedores",
      "Dinámico y competitivo",
    ],
  },
  {
    id: "cinco-fuerzas",
    title: "Modelo de las Cinco Fuerzas de Porter",
    content: "Este modelo analiza la intensidad competitiva mediante cinco fuerzas clave. Es una herramienta fundamental para entender la estructura competitiva del sector y la rentabilidad potencial.",
    examples: [
      "Rivalidad entre competidores: Número de competidores, diferenciación",
      "Poder de proveedores: Concentración, disponibilidad de alternativas",
      "Poder de clientes: Volumen de compra, sensibilidad al precio",
      "Amenaza de sustitutos: Productos alternativos, cambios tecnológicos",
      "Amenaza de nuevos competidores: Barreras de entrada, economías de escala",
    ],
    keyPoints: [
      "Analiza 5 fuerzas competitivas",
      "Determina atractivo del sector",
      "Guía decisiones estratégicas",
      "Aplicable a cualquier industria",
    ],
  },
  {
    id: "actores",
    title: "Actores Principales del Mesoentorno",
    content: "El mesoentorno incluye varios actores clave: competidores directos, proveedores, clientes, productos sustitutos y nuevos competidores potenciales. Cada uno ejerce influencia en la dinámica competitiva.",
    examples: [
      "Competidores: Empresas con productos similares",
      "Proveedores: Suministradores de insumos críticos",
      "Clientes: Demandantes de productos/servicios",
      "Sustitutos: Alternativas que satisfacen misma necesidad",
      "Nuevos entrantes: Empresas que podrían ingresar al sector",
    ],
    keyPoints: [
      "Cada actor tiene poder de negociación",
      "Relaciones interdependientes",
      "Afecta márgenes de rentabilidad",
      "Requiere monitoreo competitivo",
    ],
  },
];

const microentornoContent: TutorialSection[] = [
  {
    id: "definicion",
    title: "Definición y Características",
    content: "El microentorno, también llamado entorno interno o específico, representa los factores internos de la empresa y sus relaciones directas con stakeholders inmediatos. Está bajo control directo de la empresa y las decisiones gerenciales pueden modificarlo significativamente.",
    examples: [
      "Recursos financieros y humanos disponibles",
      "Capacidades tecnológicas y operacionales",
      "Estructura organizacional y cultura",
      "Relaciones con clientes clave",
      "Posicionamiento competitivo",
    ],
    keyPoints: [
      "Bajo control directo de la empresa",
      "Modificable mediante decisiones gerenciales",
      "Incluye factores internos y externos cercanos",
      "Crítico para competitividad",
    ],
  },
  {
    id: "recursos",
    title: "Recursos y Capacidades",
    content: "Los recursos incluyen activos tangibles (infraestructura, capital) e intangibles (marca, conocimiento). Las capacidades son habilidades desarrolladas para ejecutar procesos y crear valor. Juntos forman la base de la ventaja competitiva.",
    examples: [
      "Recursos financieros: Capital, flujo de caja, acceso a crédito",
      "Recursos humanos: Empleados, competencias, experiencia",
      "Recursos tecnológicos: Sistemas, patentes, procesos",
      "Recursos físicos: Instalaciones, maquinaria, ubicación",
      "Capacidades: Innovación, eficiencia, servicio al cliente",
    ],
    keyPoints: [
      "Recursos tangibles e intangibles",
      "Capacidades son habilidades desarrolladas",
      "Base de ventaja competitiva",
      "Requieren inversión y desarrollo",
    ],
  },
  {
    id: "foda",
    title: "Análisis FODA Interno",
    content: "El análisis FODA complementa el análisis situacional identificando Fortalezas y Debilidades internas, así como Oportunidades y Amenazas externas. Permite alinear capacidades internas con oportunidades del mercado.",
    examples: [
      "Fortalezas: Equipo talentoso, marca fuerte, tecnología propia",
      "Debilidades: Recursos limitados, procesos ineficientes, falta de experiencia",
      "Oportunidades: Mercado en crecimiento, nuevas tecnologías, alianzas",
      "Amenazas: Competencia intensa, cambios regulatorios, crisis económica",
    ],
    keyPoints: [
      "Análisis integral de factores internos y externos",
      "Identifica áreas de mejora",
      "Guía formulación de estrategia",
      "Facilita toma de decisiones",
    ],
  },
];

export default function Tutorials() {
  const [selectedTutorial, setSelectedTutorial] = useState("macroentorno");
  const [expandedSections, setExpandedSections] = useState<string[]>([]);
  const [completedSections, setCompletedSections] = useState<string[]>([]);

  const getTutorialContent = (tutorialId: string): TutorialSection[] => {
    switch (tutorialId) {
      case "macroentorno":
        return macroentornoContent;
      case "mesoentorno":
        return mesoentornoContent;
      case "microentorno":
        return microentornoContent;
      default:
        return [];
    }
  };

  const toggleSection = (sectionId: string) => {
    setExpandedSections((prev) =>
      prev.includes(sectionId) ? prev.filter((id) => id !== sectionId) : [...prev, sectionId]
    );
  };

  const completeSection = (sectionId: string) => {
    setCompletedSections((prev) =>
      prev.includes(sectionId) ? prev.filter((id) => id !== sectionId) : [...prev, sectionId]
    );
  };

  const currentTutorial = tutorials.find((t) => t.id === selectedTutorial);
  const tutorialContent = getTutorialContent(selectedTutorial);
  const completionPercentage = (completedSections.length / tutorialContent.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-blue-200 bg-white/80 backdrop-blur-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-gradient-to-br from-blue-600 to-cyan-600 p-2">
                <svg
                  className="h-6 w-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 6.253v13m0-13C6.5 6.253 2 10.998 2 17s4.5 10.747 10 10.747c5.5 0 10-4.998 10-10.747C22 11 17.5 6.253 12 6.253z"
                  />
                </svg>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Minitutoriales Interactivos</h1>
                <p className="text-sm text-gray-600">Análisis Situacional: Macro, Meso y Microentorno</p>
              </div>
            </div>
            <Badge className="bg-blue-600 hover:bg-blue-700">Gamificado</Badge>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Tutorial Selection */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {tutorials.map((tutorial) => (
            <Card
              key={tutorial.id}
              className={`cursor-pointer transition-all border-2 ${
                selectedTutorial === tutorial.id
                  ? "border-blue-600 shadow-lg"
                  : "border-gray-200 hover:border-blue-300"
              }`}
              onClick={() => {
                setSelectedTutorial(tutorial.id);
                setExpandedSections([]);
              }}
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-4xl mb-2">{tutorial.icon}</div>
                    <CardTitle className="text-lg">{tutorial.title}</CardTitle>
                    <CardDescription className="text-xs mt-2">{tutorial.description}</CardDescription>
                  </div>
                  {tutorial.completed && (
                    <Badge className="bg-green-600">✓ Completado</Badge>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Progreso</span>
                    <span className="font-semibold text-blue-600">{completionPercentage.toFixed(0)}%</span>
                  </div>
                  <Progress value={completionPercentage} className="h-2" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Tutorial Content */}
        {currentTutorial && (
          <Card className="border-blue-200 shadow-lg">
            <CardHeader className={`bg-gradient-to-r ${currentTutorial.color} text-white`}>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-2xl">{currentTutorial.title}</CardTitle>
                  <CardDescription className="text-blue-100 mt-2">
                    {currentTutorial.description}
                  </CardDescription>
                </div>
                <div className="text-5xl">{currentTutorial.icon}</div>
              </div>
            </CardHeader>

            <CardContent className="pt-6">
              {/* Progress Bar */}
              <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-semibold text-gray-900">Tu Progreso en este Tutorial</h3>
                  <span className="text-sm font-bold text-blue-600">
                    {completedSections.length} de {tutorialContent.length} secciones completadas
                  </span>
                </div>
                <Progress value={completionPercentage} className="h-3" />
              </div>

              {/* Tutorial Sections */}
              <Accordion type="multiple" value={expandedSections} onValueChange={setExpandedSections}>
                {tutorialContent.map((section, index) => (
                  <AccordionItem key={section.id} value={section.id}>
                    <AccordionTrigger
                      onClick={() => toggleSection(section.id)}
                      className="hover:bg-gray-50 px-4 py-3 rounded-lg"
                    >
                      <div className="flex items-center gap-3 text-left">
                        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-100 text-blue-600 font-bold text-sm">
                          {index + 1}
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900">{section.title}</h3>
                          <p className="text-sm text-gray-600">
                            {section.examples.length} ejemplos • {section.keyPoints.length} puntos clave
                          </p>
                        </div>
                        {completedSections.includes(section.id) && (
                          <Badge className="bg-green-600">✓ Completado</Badge>
                        )}
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="px-4 py-4 bg-gray-50 rounded-lg">
                      <div className="space-y-6">
                        {/* Content */}
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-2">Contenido</h4>
                          <p className="text-gray-700 leading-relaxed">{section.content}</p>
                        </div>

                        {/* Key Points */}
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-3">Puntos Clave</h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                            {section.keyPoints.map((point, idx) => (
                              <div
                                key={idx}
                                className="flex items-start gap-2 p-2 bg-white rounded border border-blue-200"
                              >
                                <span className="text-blue-600 font-bold mt-1">✓</span>
                                <span className="text-gray-700 text-sm">{point}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Examples */}
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-3">Ejemplos Prácticos</h4>
                          <div className="space-y-2">
                            {section.examples.map((example, idx) => (
                              <div
                                key={idx}
                                className="p-3 bg-white rounded border-l-4 border-blue-600 hover:shadow-md transition-shadow"
                              >
                                <p className="text-gray-700 text-sm">{example}</p>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Complete Button */}
                        <Button
                          onClick={() => completeSection(section.id)}
                          className={`w-full ${
                            completedSections.includes(section.id)
                              ? "bg-green-600 hover:bg-green-700"
                              : "bg-blue-600 hover:bg-blue-700"
                          } text-white`}
                        >
                          {completedSections.includes(section.id)
                            ? "✓ Sección Completada"
                            : "Marcar como Completada"}
                        </Button>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        )}

        {/* Learning Tips */}
        <Card className="mt-8 border-cyan-200 shadow-lg">
          <CardHeader>
            <CardTitle className="text-cyan-700">💡 Consejos para Aprender Mejor</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-cyan-50 rounded-lg border border-cyan-200">
                <h4 className="font-semibold text-cyan-900 mb-2">1. Lee Completamente</h4>
                <p className="text-sm text-gray-700">
                  Lee toda la sección antes de marcarla como completada para asimilar bien los conceptos.
                </p>
              </div>
              <div className="p-4 bg-teal-50 rounded-lg border border-teal-200">
                <h4 className="font-semibold text-teal-900 mb-2">2. Analiza Ejemplos</h4>
                <p className="text-sm text-gray-700">
                  Relaciona los ejemplos con situaciones reales de tu industria o empresa.
                </p>
              </div>
              <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                <h4 className="font-semibold text-blue-900 mb-2">3. Completa Todos</h4>
                <p className="text-sm text-gray-700">
                  Completa todos los tutoriales para obtener una visión integral del análisis situacional.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quiz Section */}
        <Card className="mt-8 border-green-200 shadow-lg">
          <CardHeader>
            <CardTitle className="text-green-700">🎮 Gamificación: Desafío de Conocimiento</CardTitle>
            <CardDescription>
              Responde preguntas sobre lo que has aprendido y gana puntos
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                <h4 className="font-semibold text-gray-900 mb-2">
                  Pregunta 1: ¿Cuál es la principal característica del macroentorno?
                </h4>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" name="q1" className="w-4 h-4" />
                    <span className="text-gray-700">Está bajo control directo de la empresa</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" name="q1" className="w-4 h-4" />
                    <span className="text-gray-700">
                      Está fuera del control directo y afecta a todas las organizaciones
                    </span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" name="q1" className="w-4 h-4" />
                    <span className="text-gray-700">Solo incluye factores económicos</span>
                  </label>
                </div>
              </div>

              <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                <h4 className="font-semibold text-gray-900 mb-2">
                  Pregunta 2: ¿Cuántas fuerzas analiza el modelo de Porter?
                </h4>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" name="q2" className="w-4 h-4" />
                    <span className="text-gray-700">Tres fuerzas</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" name="q2" className="w-4 h-4" />
                    <span className="text-gray-700">Cuatro fuerzas</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" name="q2" className="w-4 h-4" />
                    <span className="text-gray-700">Cinco fuerzas</span>
                  </label>
                </div>
              </div>

              <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                Enviar Respuestas y Ganar Puntos
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>

      {/* Footer */}
      <footer className="border-t border-blue-200 bg-white mt-12">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center text-sm text-gray-600">
            <p>© 2025 Minitutoriales de Análisis Situacional. Desarrollado por Ariel Carvajal Olaya.</p>
            <p className="mt-2">Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

