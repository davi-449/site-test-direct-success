import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export function ContactForm() {
  return (
    <section className="py-20 bg-white">
      <div className="container px-4 mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Pronto para decolar?</h2>
          <p className="text-gray-600">
            Preencha o formulário abaixo e um de nossos especialistas entrará em contato.
          </p>
        </div>
        <form className="space-y-6 bg-gray-50 p-8 rounded-2xl border border-gray-100 shadow-lg">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="name">Nome Completo</Label>
              <Input id="name" placeholder="Ex: João Silva" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">E-mail Corporativo</Label>
              <Input id="email" type="email" placeholder="joao@empresa.com" required />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="subject">Assunto</Label>
            <Input id="subject" placeholder="Como podemos ajudar?" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="message">Mensagem</Label>
            <Textarea id="message" placeholder="Conte-nos um pouco sobre seu projeto..." className="min-h-[120px]" required />
          </div>
          <Button type="submit" size="lg" className="w-full text-lg">
            Enviar Solicitação
          </Button>
        </form>
      </div>
    </section>
  );
}
