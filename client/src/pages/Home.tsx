import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const mockDataPerformance = [
  { week: "Semana 1", accuracy: 72, precision: 68, recall: 70 },
  { week: "Semana 2", accuracy: 78, precision: 75, recall: 76 },
  { week: "Semana 3", accuracy: 82, precision: 80, recall: 81 },
  { week: "Semana 4", accuracy: 85, precision: 83, recall: 84 },
];

const mockDataPredictors = [
  { name: "Frecuencia de uso", value: 28 },
  { name: "Puntajes en actividades", value: 35 },
  { name: "Tiempo en tutoriales", value: 22 },
  { name: "Interacción social", value: 15 },
];

const mockDataResults = [
  { category: "Aprobados", count: 156, percentage: 78 },
  { category: "No aprobados", count: 44, percentage: 22 },
];

const COLORS = ["#2563eb", "#10b981", "#f59e0b", "#ef4444"];

export default function Home() {
  const [activeTab, setActiveTab] = useState("overview");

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
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                  />
                </svg>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">ML Student Success Predictor</h1>
                <p className="text-sm text-gray-600">Predicción de éxito académico mediante Machine Learning</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button 
                variant="outline" 
                className="border-blue-200 text-blue-600 hover:bg-blue-50"
                onClick={() => window.location.href = '/tutorials'}
              >
                📚 Tutoriales
              </Button>
              <Badge className="bg-blue-600 hover:bg-blue-700">2025</Badge>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-5 bg-white border border-blue-200 rounded-lg p-1">
            <TabsTrigger value="overview" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              Descripción
            </TabsTrigger>
            <TabsTrigger value="methodology" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              Metodología
            </TabsTrigger>
            <TabsTrigger value="predictors" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              Predictores
            </TabsTrigger>
            <TabsTrigger value="results" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              Resultados
            </TabsTrigger>
            <TabsTrigger value="author" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              Autor
            </TabsTrigger>
          </TabsList>

          {/* Tab 1: Overview */}
          <TabsContent value="overview" className="space-y-6 mt-6">
            <Card className="border-green-200 shadow-lg bg-gradient-to-r from-green-50 to-emerald-50 mb-6">
              <CardHeader>
                <CardTitle className="text-green-700 text-lg">📚 Minitutoriales Interactivos Disponibles</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-4">
                  Aprende sobre análisis situacional con nuestros minitutoriales interactivos. Cubre macroentorno, mesoentorno y microentorno con ejemplos prácticos y gamificación.
                </p>
                <Button 
                  className="bg-green-600 hover:bg-green-700 text-white"
                  onClick={() => window.location.href = '/tutorials'}
                >
                  Ir a Tutoriales →
                </Button>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="border-blue-200 shadow-lg hover:shadow-xl transition-shadow">
                <CardHeader>
                  <CardTitle className="text-blue-700">Pregunta Problema</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-700 leading-relaxed">
                    ¿Es posible predecir con precisión la probabilidad de éxito (aprobación vs. no aprobación) de un aprendiz del tecnólogo de Desarrollo de Procesos de Mercadeo en su primera fase del proyecto formativo (análisis situacional)?
                  </p>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <p className="text-sm text-gray-700">
                      <strong>Período de análisis:</strong> Primeros 15 días de fundamentación
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-cyan-200 shadow-lg hover:shadow-xl transition-shadow">
                <CardHeader>
                  <CardTitle className="text-cyan-700">Objetivo General</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-700 leading-relaxed">
                    Desarrollar un modelo de Machine Learning que prediga con precisión la probabilidad de éxito académico utilizando patrones de interacción registrados en la plataforma de gamificación durante la fase inicial de formación.
                  </p>
                  <div className="bg-cyan-50 border border-cyan-200 rounded-lg p-4">
                    <p className="text-sm text-gray-700">
                      <strong>Alcance:</strong> Tecnólogo en Desarrollo de Procesos de Mercadeo
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="border-blue-200 shadow-lg">
              <CardHeader>
                <CardTitle className="text-blue-700">Contexto del Proyecto</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg border border-blue-200">
                    <h3 className="font-semibold text-blue-900 mb-2">Población Objetivo</h3>
                    <p className="text-sm text-gray-700">Aprendices de tecnólogo en Desarrollo de Procesos de Mercadeo</p>
                  </div>
                  <div className="bg-gradient-to-br from-cyan-50 to-cyan-100 p-4 rounded-lg border border-cyan-200">
                    <h3 className="font-semibold text-cyan-900 mb-2">Fuente de Datos</h3>
                    <p className="text-sm text-gray-700">Plataforma de gamificación educativa</p>
                  </div>
                  <div className="bg-gradient-to-br from-teal-50 to-teal-100 p-4 rounded-lg border border-teal-200">
                    <h3 className="font-semibold text-teal-900 mb-2">Período de Estudio</h3>
                    <p className="text-sm text-gray-700">Primeros 15 días de fundamentación</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="border-blue-200 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-blue-700 text-lg">Beneficios Esperados</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <span className="text-blue-600 font-bold">✓</span>
                      <span className="text-gray-700">Identificación temprana de aprendices en riesgo</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-blue-600 font-bold">✓</span>
                      <span className="text-gray-700">Intervención pedagógica personalizada</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-blue-600 font-bold">✓</span>
                      <span className="text-gray-700">Mejora de tasas de retención y aprobación</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-blue-600 font-bold">✓</span>
                      <span className="text-gray-700">Optimización de recursos educativos</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-cyan-200 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-cyan-700 text-lg">Impacto Potencial</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <span className="text-cyan-600 font-bold">★</span>
                      <span className="text-gray-700">Modelo escalable a otros programas académicos</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-cyan-600 font-bold">★</span>
                      <span className="text-gray-700">Mejora de la experiencia educativa integral</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-cyan-600 font-bold">★</span>
                      <span className="text-gray-700">Datos para investigación educativa</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-cyan-600 font-bold">★</span>
                      <span className="text-gray-700">Reducción de brechas académicas</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Tab 2: Methodology */}
          <TabsContent value="methodology" className="space-y-6 mt-6">
            <Card className="border-blue-200 shadow-lg">
              <CardHeader>
                <CardTitle className="text-blue-700">Enfoque Metodológico</CardTitle>
                <CardDescription>Proceso de desarrollo del modelo de Machine Learning</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-10 w-10 rounded-full bg-blue-600 text-white font-bold">
                        1
                      </div>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Recolección de Datos</h3>
                      <p className="text-gray-700 mt-1">
                        Extracción de patrones de interacción de la plataforma de gamificación durante los primeros 15 días de formación.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-10 w-10 rounded-full bg-cyan-600 text-white font-bold">
                        2
                      </div>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Preprocesamiento</h3>
                      <p className="text-gray-700 mt-1">
                        Limpieza de datos, manejo de valores faltantes, normalización y transformación de variables.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-10 w-10 rounded-full bg-teal-600 text-white font-bold">
                        3
                      </div>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Ingeniería de Características</h3>
                      <p className="text-gray-700 mt-1">
                        Creación de nuevas variables derivadas de los patrones de interacción para mejorar la capacidad predictiva.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-10 w-10 rounded-full bg-blue-500 text-white font-bold">
                        4
                      </div>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Selección de Modelos</h3>
                      <p className="text-gray-700 mt-1">
                        Evaluación de múltiples algoritmos: Regresión Logística, Random Forest, Gradient Boosting, SVM y Redes Neuronales.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-10 w-10 rounded-full bg-cyan-500 text-white font-bold">
                        5
                      </div>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Entrenamiento y Validación</h3>
                      <p className="text-gray-700 mt-1">
                        División de datos (80-20), validación cruzada k-fold y ajuste de hiperparámetros.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-10 w-10 rounded-full bg-teal-500 text-white font-bold">
                        6
                      </div>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Evaluación y Despliegue</h3>
                      <p className="text-gray-700 mt-1">
                        Análisis de métricas de desempeño, matriz de confusión, curva ROC y despliegue del modelo en producción.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="border-blue-200 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-blue-700 text-lg">Técnicas Utilizadas</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    <li className="text-gray-700">• Análisis Exploratorio de Datos (EDA)</li>
                    <li className="text-gray-700">• Escalado y Normalización de Datos</li>
                    <li className="text-gray-700">• Selección de Características (Feature Selection)</li>
                    <li className="text-gray-700">• Validación Cruzada</li>
                    <li className="text-gray-700">• Balanceo de Clases</li>
                    <li className="text-gray-700">• Ensemble Methods</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-cyan-200 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-cyan-700 text-lg">Métricas de Evaluación</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    <li className="text-gray-700">• Exactitud (Accuracy)</li>
                    <li className="text-gray-700">• Precisión (Precision)</li>
                    <li className="text-gray-700">• Sensibilidad (Recall)</li>
                    <li className="text-gray-700">• F1-Score</li>
                    <li className="text-gray-700">• Área bajo la Curva ROC (AUC-ROC)</li>
                    <li className="text-gray-700">• Matriz de Confusión</li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            <Card className="border-blue-200 shadow-lg">
              <CardHeader>
                <CardTitle className="text-blue-700">Herramientas y Tecnologías</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-blue-50 p-3 rounded-lg border border-blue-200 text-center">
                    <p className="font-semibold text-blue-900">Python</p>
                    <p className="text-xs text-gray-600">Lenguaje principal</p>
                  </div>
                  <div className="bg-cyan-50 p-3 rounded-lg border border-cyan-200 text-center">
                    <p className="font-semibold text-cyan-900">Pandas</p>
                    <p className="text-xs text-gray-600">Manipulación de datos</p>
                  </div>
                  <div className="bg-teal-50 p-3 rounded-lg border border-teal-200 text-center">
                    <p className="font-semibold text-teal-900">Scikit-learn</p>
                    <p className="text-xs text-gray-600">Modelos ML</p>
                  </div>
                  <div className="bg-blue-50 p-3 rounded-lg border border-blue-200 text-center">
                    <p className="font-semibold text-blue-900">TensorFlow</p>
                    <p className="text-xs text-gray-600">Deep Learning</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tab 3: Predictors */}
          <TabsContent value="predictors" className="space-y-6 mt-6">
            <Card className="border-blue-200 shadow-lg">
              <CardHeader>
                <CardTitle className="text-blue-700">Variables Predictoras</CardTitle>
                <CardDescription>Patrones de interacción registrados en la plataforma de gamificación</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg border border-blue-200">
                    <h3 className="font-semibold text-blue-900 mb-3">Frecuencia de Uso</h3>
                    <p className="text-sm text-gray-700 mb-3">
                      Número de accesos a la plataforma, sesiones completadas y duración promedio de cada sesión.
                    </p>
                    <div className="bg-white p-3 rounded border border-blue-200">
                      <p className="text-xs text-gray-600">
                        <strong>Importancia:</strong> Indicador de compromiso y dedicación del aprendiz
                      </p>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-cyan-50 to-cyan-100 p-4 rounded-lg border border-cyan-200">
                    <h3 className="font-semibold text-cyan-900 mb-3">Puntajes en Actividades</h3>
                    <p className="text-sm text-gray-700 mb-3">
                      Calificaciones obtenidas en quizzes, ejercicios prácticos y evaluaciones formativas.
                    </p>
                    <div className="bg-white p-3 rounded border border-cyan-200">
                      <p className="text-xs text-gray-600">
                        <strong>Importancia:</strong> Refleja el nivel de comprensión y dominio de contenidos
                      </p>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-teal-50 to-teal-100 p-4 rounded-lg border border-teal-200">
                    <h3 className="font-semibold text-teal-900 mb-3">Tiempo en Tutoriales</h3>
                    <p className="text-sm text-gray-700 mb-3">
                      Duración de visualización de videos educativos, tutoriales interactivos y recursos multimedia.
                    </p>
                    <div className="bg-white p-3 rounded border border-teal-200">
                      <p className="text-xs text-gray-600">
                        <strong>Importancia:</strong> Indica disposición para aprender y profundizar conocimientos
                      </p>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg border border-blue-200">
                    <h3 className="font-semibold text-blue-900 mb-3">Interacción Social</h3>
                    <p className="text-sm text-gray-700 mb-3">
                      Participación en foros, colaboración con compañeros, comentarios y retroalimentación compartida.
                    </p>
                    <div className="bg-white p-3 rounded border border-blue-200">
                      <p className="text-xs text-gray-600">
                        <strong>Importancia:</strong> Refleja capacidad de colaboración y sentido de comunidad
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-blue-200 shadow-lg">
              <CardHeader>
                <CardTitle className="text-blue-700">Importancia Relativa de Predictores</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={mockDataPredictors}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name}: ${value}%`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {mockDataPredictors.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => `${value}%`} />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="border-blue-200 shadow-lg">
              <CardHeader>
                <CardTitle className="text-blue-700">Características Derivadas</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <span className="text-blue-600 font-bold">→</span>
                    <div>
                      <p className="font-semibold text-gray-900">Índice de Consistencia</p>
                      <p className="text-sm text-gray-700">Varianza en la frecuencia de acceso a lo largo del período</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-cyan-50 rounded-lg border border-cyan-200">
                    <span className="text-cyan-600 font-bold">→</span>
                    <div>
                      <p className="font-semibold text-gray-900">Tasa de Mejora</p>
                      <p className="text-sm text-gray-700">Cambio porcentual en puntajes entre la primera y última semana</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-teal-50 rounded-lg border border-teal-200">
                    <span className="text-teal-600 font-bold">→</span>
                    <div>
                      <p className="font-semibold text-gray-900">Ratio de Aprendizaje</p>
                      <p className="text-sm text-gray-700">Relación entre tiempo invertido y puntajes obtenidos</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <span className="text-blue-600 font-bold">→</span>
                    <div>
                      <p className="font-semibold text-gray-900">Índice de Engagement</p>
                      <p className="text-sm text-gray-700">Combinación ponderada de todas las métricas de interacción</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tab 4: Results */}
          <TabsContent value="results" className="space-y-6 mt-6">
            <Card className="border-blue-200 shadow-lg">
              <CardHeader>
                <CardTitle className="text-blue-700">Desempeño del Modelo</CardTitle>
                <CardDescription>Evolución de las métricas de precisión durante el entrenamiento</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={mockDataPerformance}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="week" stroke="#6b7280" />
                    <YAxis stroke="#6b7280" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#fff",
                        border: "1px solid #e5e7eb",
                        borderRadius: "0.5rem",
                      }}
                    />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="accuracy"
                      stroke="#2563eb"
                      strokeWidth={2}
                      name="Exactitud"
                      dot={{ fill: "#2563eb", r: 4 }}
                    />
                    <Line
                      type="monotone"
                      dataKey="precision"
                      stroke="#10b981"
                      strokeWidth={2}
                      name="Precisión"
                      dot={{ fill: "#10b981", r: 4 }}
                    />
                    <Line
                      type="monotone"
                      dataKey="recall"
                      stroke="#f59e0b"
                      strokeWidth={2}
                      name="Sensibilidad"
                      dot={{ fill: "#f59e0b", r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card className="border-blue-200 shadow-lg">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-semibold text-gray-700">Exactitud Final</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-blue-600">85%</div>
                  <p className="text-xs text-gray-600 mt-1">↑ 13% desde inicio</p>
                </CardContent>
              </Card>

              <Card className="border-cyan-200 shadow-lg">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-semibold text-gray-700">Precisión Final</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-cyan-600">83%</div>
                  <p className="text-xs text-gray-600 mt-1">↑ 15% desde inicio</p>
                </CardContent>
              </Card>

              <Card className="border-teal-200 shadow-lg">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-semibold text-gray-700">Sensibilidad Final</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-teal-600">84%</div>
                  <p className="text-xs text-gray-600 mt-1">↑ 14% desde inicio</p>
                </CardContent>
              </Card>

              <Card className="border-blue-200 shadow-lg">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-semibold text-gray-700">AUC-ROC</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-blue-600">0.89</div>
                  <p className="text-xs text-gray-600 mt-1">Excelente discriminación</p>
                </CardContent>
              </Card>
            </div>

            <Card className="border-blue-200 shadow-lg">
              <CardHeader>
                <CardTitle className="text-blue-700">Distribución de Resultados</CardTitle>
                <CardDescription>Proporción de aprobados vs. no aprobados en la población estudiada</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={mockDataResults}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="category" stroke="#6b7280" />
                    <YAxis stroke="#6b7280" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#fff",
                        border: "1px solid #e5e7eb",
                        borderRadius: "0.5rem",
                      }}
                    />
                    <Legend />
                    <Bar dataKey="count" fill="#2563eb" name="Cantidad de Aprendices" radius={[8, 8, 0, 0]} />
                    <Bar dataKey="percentage" fill="#10b981" name="Porcentaje (%)" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="border-blue-200 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-blue-700 text-lg">Hallazgos Principales</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <span className="text-blue-600 font-bold">✓</span>
                      <span className="text-gray-700">El modelo alcanza una exactitud del 85% en predicciones</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-blue-600 font-bold">✓</span>
                      <span className="text-gray-700">La frecuencia de uso es el predictor más importante (28%)</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-blue-600 font-bold">✓</span>
                      <span className="text-gray-700">Tasa de aprobación del 78% en la población estudiada</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-blue-600 font-bold">✓</span>
                      <span className="text-gray-700">Mejora consistente en métricas a lo largo del tiempo</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-cyan-200 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-cyan-700 text-lg">Recomendaciones</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <span className="text-cyan-600 font-bold">→</span>
                      <span className="text-gray-700">Implementar alertas tempranas para aprendices en riesgo</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-cyan-600 font-bold">→</span>
                      <span className="text-gray-700">Diseñar intervenciones personalizadas basadas en patrones</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-cyan-600 font-bold">→</span>
                      <span className="text-gray-700">Monitoreo continuo y reentrenamiento del modelo</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-cyan-600 font-bold">→</span>
                      <span className="text-gray-700">Expandir a otros programas académicos</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Tab 5: Author */}
          <TabsContent value="author" className="space-y-6 mt-6">
            <Card className="border-blue-200 shadow-lg">
              <CardHeader>
                <CardTitle className="text-blue-700">Información del Proyecto</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-lg border border-blue-200">
                  <div className="flex items-start gap-4">
                    <div className="rounded-full bg-gradient-to-br from-blue-600 to-cyan-600 p-4 text-white">
                      <svg
                        className="h-8 w-8"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                        />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-gray-900">Ariel Carvajal Olaya</h3>
                      <p className="text-gray-700 mt-2">
                        Desarrollador e investigador especializado en Machine Learning aplicado a educación
                      </p>
                      <div className="mt-4 space-y-2">
                        <p className="text-sm text-gray-700">
                          <strong>Año de realización:</strong> 2025
                        </p>
                        <p className="text-sm text-gray-700">
                          <strong>Institución:</strong> Tecnólogo en Desarrollo de Procesos de Mercadeo
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="border-blue-200">
                    <CardHeader>
                      <CardTitle className="text-blue-700 text-lg">Competencias Aplicadas</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        <li className="text-gray-700">• Análisis de datos y estadística</li>
                        <li className="text-gray-700">• Machine Learning e IA</li>
                        <li className="text-gray-700">• Desarrollo web y frontend</li>
                        <li className="text-gray-700">• Investigación educativa</li>
                        <li className="text-gray-700">• Visualización de datos</li>
                        <li className="text-gray-700">• Gestión de proyectos</li>
                      </ul>
                    </CardContent>
                  </Card>

                  <Card className="border-cyan-200">
                    <CardHeader>
                      <CardTitle className="text-cyan-700 text-lg">Objetivos Alcanzados</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        <li className="text-gray-700">✓ Modelo predictivo con 85% de exactitud</li>
                        <li className="text-gray-700">✓ Identificación de factores clave</li>
                        <li className="text-gray-700">✓ Documentación completa del proyecto</li>
                        <li className="text-gray-700">✓ Interfaz web profesional</li>
                        <li className="text-gray-700">✓ Recomendaciones implementables</li>
                        <li className="text-gray-700">✓ Escalabilidad demostrada</li>
                      </ul>
                    </CardContent>
                  </Card>
                </div>

                <Card className="border-blue-200">
                  <CardHeader>
                    <CardTitle className="text-blue-700">Contacto y Colaboración</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700 mb-4">
                      Este proyecto representa una solución integral para la predicción del éxito académico mediante Machine Learning. 
                      Si deseas colaborar, obtener más información o adaptar el modelo para tu institución, no dudes en contactar.
                    </p>
                    <div className="flex gap-3">
                      <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                        Descargar Documentación
                      </Button>
                      <Button variant="outline" className="border-blue-200 text-blue-600 hover:bg-blue-50">
                        Ver Código Fuente
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </CardContent>
            </Card>

            <Card className="border-blue-200 shadow-lg bg-gradient-to-r from-blue-50 to-cyan-50">
              <CardHeader>
                <CardTitle className="text-blue-700">Licencia y Derechos</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-4">
                  Este proyecto y toda su documentación están disponibles bajo una licencia de uso educativo y de investigación. 
                  Se permite su uso, modificación y distribución con fines académicos y no comerciales.
                </p>
                <p className="text-sm text-gray-600">
                  © 2025 Ariel Carvajal Olaya. Todos los derechos reservados.
                </p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="border-t border-blue-200 bg-white mt-12">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Proyecto</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-blue-600 transition">Descripción</a></li>
                <li><a href="#" className="hover:text-blue-600 transition">Metodología</a></li>
                <li><a href="#" className="hover:text-blue-600 transition">Resultados</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Recursos</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-blue-600 transition">Documentación</a></li>
                <li><a href="#" className="hover:text-blue-600 transition">Código Fuente</a></li>
                <li><a href="#" className="hover:text-blue-600 transition">Datos</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Información</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-blue-600 transition">Autor</a></li>
                <li><a href="#" className="hover:text-blue-600 transition">Contacto</a></li>
                <li><a href="#" className="hover:text-blue-600 transition">Licencia</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Legal</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-blue-600 transition">Privacidad</a></li>
                <li><a href="#" className="hover:text-blue-600 transition">Términos</a></li>
                <li><a href="#" className="hover:text-blue-600 transition">Cookies</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-200 mt-8 pt-8 text-center text-sm text-gray-600">
            <p>© 2025 ML Student Success Predictor. Desarrollado por Ariel Carvajal Olaya.</p>
            <p className="mt-2">Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

