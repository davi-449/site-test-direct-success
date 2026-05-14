import { CheckCircle, BarChart, Rocket, Shield } from "lucide-react";

const features = [
  {
    title: "Estratégia sob Medida",
    description: "Analisamos seu mercado para criar uma presença digital única.",
    icon: Rocket,
  },
  {
    title: "Alta Conversão",
    description: "Páginas otimizadas para transformar visitantes em clientes fiéis.",
    icon: BarChart,
  },
  {
    title: "Segurança Total",
    description: "Sua infraestrutura protegida com as melhores práticas do mercado.",
    icon: Shield,
  },
  {
    title: "Suporte Especializado",
    description: "Time dedicado para garantir que seu site nunca pare de vender.",
    icon: CheckCircle,
  },
];

export function Features() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container px-4 mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Por que nos escolher?</h2>
          <p className="text-gray-600 max-w-xl mx-auto">
            Combinamos design moderno com tecnologia de ponta para entregar resultados excepcionais.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <feature.icon className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
