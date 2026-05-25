import React, { useEffect } from 'react';
import { motion, useAnimation, useInView } from 'framer-motion';
import { 
  MessageCircle, 
  MapPin, 
  Phone, 
  Star, 
  CheckCircle2, 
  ChevronRight, 
  Menu, 
  X,
  Hammer,
  Palette,
  Clock,
  Award
} from 'lucide-react';
import { cn } from './lib/utils';

// --- Components ---

const Reveal = ({ children, width = "fit-content", className }: { children: React.ReactNode, width?: "fit-content" | "100%", className?: string }) => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true });
  const mainControls = useAnimation();

  useEffect(() => {
    if (isInView) {
      mainControls.start("visible");
    }
  }, [isInView, mainControls]);

  return (
    <div ref={ref} className={cn("relative overflow-hidden", className)} style={{ width }}>
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 75 },
          visible: { opacity: 1, y: 0 },
        }}
        initial="hidden"
        animate={mainControls}
        transition={{ duration: 0.5, delay: 0.25 }}
      >
        {children}
      </motion.div>
    </div>
  );
};

const SectionHeading = ({ title, subtitle, light = false }: { title: string, subtitle?: string, light?: boolean }) => (
  <div className="mb-12 md:mb-20">
    <Reveal>
      <h2 className={cn("text-3xl md:text-5xl font-serif mb-4", light ? "text-white" : "text-zinc-900")}>
        {title}
      </h2>
    </Reveal>
    {subtitle && (
      <Reveal>
        <p className={cn("text-lg max-w-2xl", light ? "text-zinc-400" : "text-zinc-600")}>
          {subtitle}
        </p>
      </Reveal>
    )}
  </div>
);

const ProjectCard = ({ title, category, image }: { title: string, category: string, image: string }) => (
  <motion.div 
    whileHover={{ y: -10 }}
    className="group relative overflow-hidden aspect-[4/5] bg-zinc-100 cursor-pointer"
  >
    <img 
      src={image} 
      alt={title} 
      className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
    />
    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8 text-white">
      <p className="text-sm uppercase tracking-widest mb-2 font-light">{category}</p>
      <h3 className="text-2xl font-serif">{title}</h3>
    </div>
  </motion.div>
);

const FeatureCard = ({ icon: Icon, title, description }: { icon: any, title: string, description: string }) => (
  <div className="p-8 border border-zinc-200 hover:border-zinc-900 transition-colors duration-500 bg-white">
    <Icon className="w-10 h-10 mb-6 text-wood-700" />
    <h3 className="text-xl font-serif mb-4 text-zinc-900">{title}</h3>
    <p className="text-zinc-600 leading-relaxed">{description}</p>
  </div>
);

// --- Sections ---

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={cn(
      "fixed top-0 left-0 w-full z-50 transition-all duration-500 px-6 py-4 md:px-12",
      scrolled ? "bg-white/95 backdrop-blur-md shadow-sm py-3" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <a href="#" className={cn("text-2xl font-serif tracking-tighter", scrolled ? "text-zinc-900" : "text-white")}>
          HJ <span className="font-light">MARCENARIA</span>
        </a>

        {/* Desktop Menu */}
        <div className={cn("hidden md:flex items-center space-x-10 text-sm uppercase tracking-widest font-medium", scrolled ? "text-zinc-600" : "text-zinc-200")}>
          <a href="#projetos" className="hover:text-wood-600 transition-colors">Projetos</a>
          <a href="#sobre" className="hover:text-wood-600 transition-colors">Diferenciais</a>
          <a href="#contato" className="hover:text-wood-600 transition-colors text-wood-500 font-bold border-b-2 border-wood-500 pb-1">Orçamento</a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className={scrolled ? "text-zinc-900" : "text-white"} /> : <Menu className={scrolled ? "text-zinc-900" : "text-white"} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 w-full bg-white p-6 shadow-xl flex flex-col space-y-4 text-zinc-900 font-serif text-xl"
        >
          <a href="#projetos" onClick={() => setIsOpen(false)}>Projetos</a>
          <a href="#sobre" onClick={() => setIsOpen(false)}>Sobre</a>
          <a href="#contato" onClick={() => setIsOpen(false)}>Contato</a>
        </motion.div>
      )}
    </nav>
  );
};

const Hero = () => (
  <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
    <div className="absolute inset-0 z-0">
      <img 
        src="https://images.unsplash.com/photo-1614200179396-2bdb77ebf81b?q=80&w=2560" 
        alt="Marcenaria de luxo" 
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-zinc-950/60" />
    </div>

    <div className="relative z-10 max-w-5xl mx-auto px-6 text-center text-white">
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-wood-400 font-medium tracking-[0.3em] uppercase mb-6"
      >
        Exclusividade & Precisão
      </motion.p>
      
      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="text-5xl md:text-8xl font-serif mb-8 leading-[1.1]"
      >
        Móveis que contam <br /> a sua história.
      </motion.h1>

      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="text-lg md:text-xl text-zinc-300 max-w-2xl mx-auto mb-12 font-light leading-relaxed"
      >
        Transformamos ambientes em experiências sensoriais através da marcenaria de alto padrão e design arquitetônico.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="flex flex-col sm:flex-row gap-4 justify-center"
      >
        <a 
          href="https://wa.me/5511930061869" 
          target="_blank" 
          rel="noopener noreferrer"
          className="bg-wood-600 hover:bg-wood-700 text-white px-10 py-5 text-sm uppercase tracking-widest font-bold transition-all duration-300 flex items-center justify-center gap-2"
        >
          Solicitar Orçamento <ChevronRight className="w-4 h-4" />
        </a>
        <a 
          href="#projetos"
          className="bg-transparent border border-white hover:bg-white hover:text-zinc-900 text-white px-10 py-5 text-sm uppercase tracking-widest font-bold transition-all duration-300"
        >
          Ver Portfolio
        </a>
      </motion.div>
    </div>

    <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce hidden md:block">
      <div className="w-[1px] h-20 bg-gradient-to-b from-transparent via-white to-transparent" />
    </div>
  </section>
);

const Portfolio = () => (
  <section id="projetos" className="py-24 bg-white px-6">
    <div className="max-w-7xl mx-auto">
      <SectionHeading 
        title="Obras Recentes" 
        subtitle="Uma seleção de nossos projetos mais emblemáticos, onde a funcionalidade encontra a arte."
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <ProjectCard 
          title="Living Minimalista" 
          category="Residencial" 
          image="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2560"
        />
        <ProjectCard 
          title="Cozinha Gourmet" 
          category="Interiores" 
          image="https://images.unsplash.com/photo-1556912173-3bb406ef7e77?q=80&w=2560"
        />
        <ProjectCard 
          title="Suíte Master" 
          category="Residencial" 
          image="https://images.unsplash.com/photo-1616594039964-ae9021a400a0?q=80&w=2560"
        />
        <ProjectCard 
          title="Home Office Dark" 
          category="Corporativo" 
          image="https://images.unsplash.com/photo-1593062096033-9a26b09da705?q=80&w=2560"
        />
        <ProjectCard 
          title="Closet Inteligente" 
          category="Residencial" 
          image="https://images.unsplash.com/photo-1595428774223-ef52624120d2?q=80&w=2560"
        />
        <ProjectCard 
          title="Espaço Corporativo" 
          category="Corporativo" 
          image="https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=2560"
        />
      </div>
    </div>
  </section>
);

const Features = () => (
  <section id="sobre" className="py-24 bg-zinc-50 px-6">
    <div className="max-w-7xl mx-auto">
      <SectionHeading 
        title="Por que escolher a HJ?" 
        subtitle="Nosso compromisso é com a excelência técnica e a satisfação absoluta de cada cliente."
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <FeatureCard 
          icon={Hammer} 
          title="Matéria-Prima Premium" 
          description="Utilizamos apenas madeiras e ferragens das melhores marcas mundiais para garantir durabilidade vitalícia."
        />
        <FeatureCard 
          icon={Palette} 
          title="Design Sob Medida" 
          description="Cada detalhe é pensado para otimizar seu espaço e refletir seu estilo pessoal com exclusividade."
        />
        <FeatureCard 
          icon={Clock} 
          title="Entrega Pontual" 
          description="Respeitamos rigorosamente os prazos acordados, sem surpresas ou atrasos no seu cronograma."
        />
        <FeatureCard 
          icon={Award} 
          title="Garantia de Fábrica" 
          description="Oferecemos suporte completo pós-venda e garantia total em todos os nossos projetos executados."
        />
      </div>
    </div>
  </section>
);

const Testimonials = () => (
  <section className="py-24 bg-texture px-6 relative">
    <div className="absolute inset-0 bg-zinc-950/80 z-0" />
    <div className="max-w-7xl mx-auto relative z-10 text-white text-center">
      <SectionHeading 
        title="O que dizem nossos clientes" 
        subtitle="A confiança de quem já transformou seu lar conosco é nosso maior patrimônio."
        light
      />
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white/5 backdrop-blur-sm p-8 border border-white/10 text-left">
            <div className="flex text-wood-400 mb-6">
              {[1, 2, 3, 4, 5].map((s) => <Star key={s} className="w-4 h-4 fill-current" />)}
            </div>
            <p className="text-zinc-300 italic mb-8 leading-relaxed">
              "Trabalho impecável. Desde o primeiro atendimento até a montagem final, a HJ Marcenaria demonstrou um profissionalismo raro no mercado. Meus móveis ficaram perfeitos."
            </p>
            <div>
              <p className="font-serif text-lg">Ricardo Fontes</p>
              <p className="text-zinc-500 text-sm uppercase tracking-widest">Empresário</p>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-16 flex justify-center items-center gap-2 text-zinc-400">
        <span className="text-4xl font-serif text-white">4.5</span>
        <div className="flex flex-col items-start">
          <div className="flex text-wood-500">
            {[1, 2, 3, 4, 5].map((s) => <Star key={s} className="w-3 h-3 fill-current" />)}
          </div>
          <span className="text-xs uppercase tracking-tighter">Média Baseada em 21 avaliações</span>
        </div>
      </div>
    </div>
  </section>
);

const ContactCTA = () => (
  <section id="contato" className="py-24 px-6 bg-white overflow-hidden">
    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
      <div>
        <h2 className="text-4xl md:text-6xl font-serif text-zinc-900 mb-8">Vamos tirar seu projeto do papel?</h2>
        <p className="text-xl text-zinc-600 mb-12 leading-relaxed">
          Entre em contato agora e agende uma consultoria gratuita com nossos especialistas. 
          Levamos a sério cada milímetro do seu sonho.
        </p>
        
        <div className="space-y-6 mb-12">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-wood-100 flex items-center justify-center text-wood-700">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-zinc-400 uppercase font-bold">Telefone</p>
              <p className="text-lg text-zinc-900">11 93006-1869</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-wood-100 flex items-center justify-center text-wood-700">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-zinc-400 uppercase font-bold">Localização</p>
              <p className="text-lg text-zinc-900 leading-tight">R. Camargo, 743 - Paulicéia, <br />São Bernardo do Campo - SP</p>
            </div>
          </div>
        </div>

        <a 
          href="https://wa.me/5511930061869" 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 bg-[#25D366] hover:bg-[#128C7E] text-white px-8 py-5 text-sm uppercase tracking-[0.2em] font-bold transition-all duration-300 shadow-xl shadow-green-200"
        >
          <MessageCircle className="w-6 h-6" /> Falar no WhatsApp
        </a>
      </div>
      
      <div className="relative">
        <div className="aspect-[4/5] bg-zinc-100">
          <img 
            src="https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2560" 
            alt="HJ Marcenaria Oficina" 
            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
          />
        </div>
        <div className="absolute -bottom-8 -left-8 bg-zinc-900 text-white p-10 hidden md:block">
          <p className="text-4xl font-serif mb-2">20+</p>
          <p className="text-xs uppercase tracking-widest text-zinc-400">Anos de <br />Experiência</p>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-zinc-950 text-white py-16 px-6 border-t border-white/5">
    <div className="max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="md:col-span-2">
          <h3 className="text-3xl font-serif mb-6 tracking-tighter">HJ <span className="font-light text-zinc-500">MARCENARIA</span></h3>
          <p className="text-zinc-500 max-w-sm mb-8 leading-relaxed">
            Móveis planejados de alto padrão em São Bernardo do Campo. Transformando ambientes com elegância, precisão e design arquitetônico.
          </p>
        </div>
        
        <div>
          <h4 className="text-xs uppercase tracking-widest text-zinc-400 font-bold mb-6">Navegação</h4>
          <ul className="space-y-4 text-zinc-500 text-sm">
            <li><a href="#" className="hover:text-white transition-colors">Início</a></li>
            <li><a href="#projetos" className="hover:text-white transition-colors">Projetos</a></li>
            <li><a href="#sobre" className="hover:text-white transition-colors">Diferenciais</a></li>
            <li><a href="#contato" className="hover:text-white transition-colors">Contato</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="text-xs uppercase tracking-widest text-zinc-400 font-bold mb-6">Atendimento</h4>
          <ul className="space-y-4 text-zinc-500 text-sm">
            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-wood-600" /> Seg - Sex: 08h às 18h</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-wood-600" /> Sábado: 09h às 13h</li>
          </ul>
        </div>
      </div>
      
      <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-zinc-600 text-[10px] uppercase tracking-widest">
        <p>© 2024 HJ Marcenaria Móveis Planejados. Todos os direitos reservados.</p>
        <p>Desenvolvido com excelência.</p>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="bg-white selection:bg-wood-200 selection:text-wood-950 font-sans">
      <Navbar />
      <Hero />
      <Portfolio />
      <Features />
      <Testimonials />
      <ContactCTA />
      <Footer />
    </div>
  );
}
