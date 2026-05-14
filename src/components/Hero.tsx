import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2000"
          alt="Modern office"
          className="w-full h-full object-cover brightness-[0.4]"
        />
      </div>
      <div className="container relative z-10 px-4 text-center text-white">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
          Transformamos sua Presença Digital em <span className="text-blue-400">Resultados Reais</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
          Estratégias de alta conversão para negócios que buscam liderar o mercado local.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" className="text-lg px-8">
            Começar Agora
          </Button>
          <Button size="lg" variant="outline" className="text-lg px-8 bg-transparent text-white border-white hover:bg-white hover:text-black">
            Ver Serviços
          </Button>
        </div>
      </div>
    </section>
  );
}
