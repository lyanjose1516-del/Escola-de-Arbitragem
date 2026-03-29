import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronDown,
  MapPin,
  Phone,
  Mail,
  Instagram,
  CheckCircle2,
  Trophy,
  BookOpen,
  Target,
  Activity,
  Flag,
  GraduationCap,
  ArrowRight,
  Clock,
  ShieldCheck,
  Star,
  Globe,
  TrendingUp,
  Newspaper
} from 'lucide-react';

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToForm = () => {
    document.getElementById('inscricao')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToPayment = () => {
    document.getElementById('pagamento')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-zinc-50 font-sans text-zinc-900 selection:bg-emerald-900 selection:text-white">
      {/* Header / Navbar */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-zinc-900/95 backdrop-blur-md py-4 shadow-lg' : 'bg-transparent py-6'
        }`}
      >
        <div className="container mx-auto px-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`transition-all duration-300 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl flex items-center justify-center overflow-hidden ${isScrolled ? 'h-10 p-1.5' : 'h-14 p-2'}`}>
              <img
                src="https://nadiribeirosalaodebeleza.com.br/wp-content/uploads/2026/03/1.png"
                alt="Logo ECAMM"
                className="h-full w-auto object-contain drop-shadow-lg"
                referrerPolicy="no-referrer"
              />
            </div>
            <span className="text-white font-bold text-xl tracking-tight hidden sm:block drop-shadow-md">ECAMM</span>
          </div>
          <button
            onClick={scrollToForm}
            className="bg-amber-500 hover:bg-amber-400 text-zinc-900 font-bold py-2.5 px-6 rounded-full transition-all transform hover:scale-105 shadow-[0_0_15px_rgba(245,158,11,0.4)] text-sm sm:text-base"
          >
            Garantir Minha Vaga
          </button>
        </div>
      </header>

      {/* 1. HERO SECTION */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-zinc-900">
        {/* Background Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1518605368461-1ee7c532066d?q=80&w=2070&auto=format&fit=crop"
            alt="Campo de futebol"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-zinc-900/80 via-emerald-950/80 to-zinc-900"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.img
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              src="https://nadiribeirosalaodebeleza.com.br/wp-content/uploads/2026/03/1.png"
              alt="Logo ECAMM"
              className="h-28 md:h-36 object-contain mx-auto mb-8 drop-shadow-2xl bg-white/10 p-3 rounded-2xl backdrop-blur-md border border-white/20"
              referrerPolicy="no-referrer"
            />
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="inline-flex items-center gap-2 bg-emerald-900/50 border border-emerald-500/30 text-emerald-300 px-4 py-1.5 rounded-full text-sm font-semibold mb-6 backdrop-blur-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Curso 2026 com Vagas Abertas
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6 tracking-tight"
            >
              Curso de Formação de <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-emerald-200">
                Árbitros Profissionais 2026
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-zinc-300 mb-10 max-w-2xl mx-auto leading-relaxed"
            >
              Aprimore seus conhecimentos, desenvolva sua carreira e entre para uma formação moderna e profissional em arbitragem esportiva.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
            >
              <button
                onClick={scrollToForm}
                className="w-full sm:w-auto bg-amber-500 hover:bg-amber-400 text-zinc-900 font-bold text-lg py-4 px-8 rounded-full transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(245,158,11,0.5)] flex items-center justify-center gap-2"
              >
                Inscreva-se Agora <ArrowRight className="w-5 h-5" />
              </button>
              <button
                onClick={scrollToForm}
                className="w-full sm:w-auto bg-transparent border-2 border-emerald-500 text-emerald-400 hover:bg-emerald-900/50 font-bold text-lg py-4 px-8 rounded-full transition-all flex items-center justify-center gap-2"
              >
                Quero Garantir Meu Desconto
              </button>
            </motion.div>

            {/* Promo Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="inline-block bg-gradient-to-r from-amber-500 to-amber-600 p-[2px] rounded-2xl shadow-xl transform rotate-1 hover:rotate-0 transition-transform"
            >
              <div className="bg-zinc-900 px-6 py-4 rounded-2xl flex items-center gap-4">
                <div className="bg-amber-500/20 p-3 rounded-full">
                  <Clock className="w-8 h-8 text-amber-500" />
                </div>
                <div className="text-left">
                  <p className="text-amber-500 font-black text-xl md:text-2xl uppercase tracking-wider">20% OFF NA MATRÍCULA</p>
                  <p className="text-zinc-300 text-sm font-medium">Aproveite até 19/04</p>
                </div>
              </div>
            </motion.div>

            {/* Extra Highlights */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto border-t border-zinc-800 pt-8"
            >
              {[
                { icon: ShieldCheck, text: "Formação Profissional" },
                { icon: Globe, text: "Metodologia Híbrida" },
                { icon: TrendingUp, text: "Carreira na Arbitragem" },
                { icon: Star, text: "Excelência Técnica" }
              ].map((item, i) => (
                <div key={i} className="flex flex-col items-center gap-2 text-zinc-400">
                  <item.icon className="w-6 h-6 text-emerald-500" />
                  <span className="text-xs md:text-sm font-medium text-center">{item.text}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. URGENCY / OFFER BLOCK */}
      <section className="bg-emerald-800 py-12 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 max-w-5xl mx-auto">
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
                As inscrições para o Curso 2026 já estão abertas.
              </h2>
              <p className="text-emerald-100 text-lg mb-4">
                Inscreva-se agora e aproveite um desconto exclusivo de <strong className="text-amber-400">20% na sua matrícula</strong>.
              </p>
              <p className="text-emerald-200 text-sm">
                Não perca essa oportunidade de aprimorar seus conhecimentos e impulsionar sua carreira!
              </p>
            </div>
            <div className="flex-shrink-0 flex flex-col items-center gap-4">
              <button
                onClick={scrollToForm}
                className="bg-amber-500 hover:bg-amber-400 text-zinc-900 font-black text-xl py-4 px-10 rounded-full transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(245,158,11,0.6)] animate-pulse"
              >
                Aproveitar 20% Agora
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. ABOUT ECAMM */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-sm font-bold text-emerald-700 tracking-widest uppercase mb-2">Sobre a Instituição</h2>
            <h3 className="text-3xl md:text-4xl font-extrabold text-zinc-900 mb-8">
              ESCOLA CATARINENSE DE ARBITRAGEM MARCO ANTÔNIO MARTINS (ECAMM)
            </h3>
            <p className="text-lg text-zinc-600 leading-relaxed mb-12">
              A ECAMM é uma escola dedicada à formação, qualificação e desenvolvimento de profissionais da arbitragem, oferecendo ensino moderno, metodologia aplicada e foco real na evolução técnica e profissional de seus alunos.
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
              {[
                { icon: Flag, text: "Formação de árbitros" },
                { icon: Activity, text: "Desenvolvimento técnico" },
                { icon: Target, text: "Preparação profissional" },
                { icon: BookOpen, text: "Ensino estruturado" },
                { icon: GraduationCap, text: "Foco em carreira" }
              ].map((item, i) => (
                <div key={i} className="flex flex-col items-center p-4 bg-zinc-50 rounded-2xl border border-zinc-100 hover:border-emerald-200 hover:shadow-md transition-all">
                  <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mb-3 text-emerald-700">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <span className="text-sm font-semibold text-zinc-800 text-center">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. COURSES / FORMATION */}
      <section className="py-24 bg-zinc-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-zinc-900 mb-4">Cursos e Formação</h2>
            <p className="text-lg text-zinc-600 max-w-2xl mx-auto">Uma grade curricular completa projetada para o seu desenvolvimento integral.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Card 1 */}
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-zinc-200 hover:shadow-xl hover:border-emerald-500/30 transition-all duration-300 group">
              <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-emerald-500 transition-colors">
                <span className="text-3xl group-hover:scale-110 transition-transform">⚽</span>
              </div>
              <h3 className="text-2xl font-bold text-zinc-900 mb-4">Curso de Arbitragem</h3>
              <p className="text-zinc-600 leading-relaxed">
                Formação voltada ao desenvolvimento técnico, regras, posicionamento, leitura de jogo e atuação profissional.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-zinc-200 hover:shadow-xl hover:border-emerald-500/30 transition-all duration-300 group">
              <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-emerald-500 transition-colors">
                <span className="text-3xl group-hover:scale-110 transition-transform">🇺🇸</span>
              </div>
              <h3 className="text-2xl font-bold text-zinc-900 mb-4">Curso de Inglês</h3>
              <p className="text-zinc-600 leading-relaxed">
                Capacitação complementar para ampliar oportunidades e desenvolvimento na carreira esportiva internacional.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-zinc-200 hover:shadow-xl hover:border-emerald-500/30 transition-all duration-300 group">
              <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-emerald-500 transition-colors">
                <span className="text-3xl group-hover:scale-110 transition-transform">🏃</span>
              </div>
              <h3 className="text-2xl font-bold text-zinc-900 mb-4">Deslocamento Tático</h3>
              <p className="text-zinc-600 leading-relaxed">
                Treinamento voltado ao posicionamento, movimentação e performance física em campo.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. BENEFITS */}
      <section className="py-20 bg-emerald-900 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-4">Por que escolher a ECAMM?</h2>
            <p className="text-emerald-200 text-lg">Diferenciais que transformam alunos em profissionais de elite.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { title: "Metodologia Híbrida Pioneira", icon: Globe },
              { title: "Formação Atualizada", icon: BookOpen },
              { title: "Foco em Profissionalização", icon: Target },
              { title: "Desenvolvimento Técnico e Tático", icon: Activity },
              { title: "Aprendizado Aplicado", icon: CheckCircle2 },
              { title: "Preparação para Crescimento na Carreira", icon: TrendingUp }
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-4 p-6 bg-emerald-800/50 rounded-2xl border border-emerald-700/50">
                <div className="bg-emerald-700 p-3 rounded-xl text-emerald-300">
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold leading-tight pt-1">{item.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. NEWS / SOCIAL PROOF */}
      <section className="py-20 bg-zinc-100">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <Newspaper className="w-8 h-8 text-emerald-700" />
              <h2 className="text-3xl font-extrabold text-zinc-900">ECAMM na Mídia</h2>
            </div>
            
            <div className="bg-white p-8 md:p-10 rounded-3xl shadow-lg border-l-8 border-emerald-600 relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-emerald-100 text-emerald-800 text-xs font-bold px-4 py-1 rounded-bl-xl">DESTAQUE</div>
              <h3 className="text-2xl md:text-3xl font-bold text-zinc-900 mb-4 leading-tight">
                Escola Catarinense de Arbitragem abre inscrições para Curso de Formação de Árbitros 2026
              </h3>
              <p className="text-lg text-zinc-600 mb-6 leading-relaxed">
                Com metodologia híbrida pioneira e foco na profissionalização, o curso inicia em julho; inscrições antecipadas garantem 20% de desconto.
              </p>
              <div className="flex items-center gap-2 text-emerald-700 font-bold bg-emerald-50 inline-flex px-4 py-2 rounded-lg">
                <Trophy className="w-5 h-5" />
                <span>Mais do que um curso, uma preparação para o futuro na arbitragem.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. GALLERY */}
      <section className="py-20 bg-zinc-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">Nossa Estrutura e Atuação</h2>
            <p className="text-zinc-400">Conheça um pouco do dia a dia da formação na ECAMM.</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
            {/* Placeholders for images - easily replaceable */}
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="group relative aspect-square overflow-hidden rounded-2xl bg-zinc-800">
                <img 
                  src={`https://images.unsplash.com/photo-1518605368461-1ee7c532066d?q=80&w=600&auto=format&fit=crop&sig=${i}`} 
                  alt={`Galeria ${i}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. REGISTRATION FORM (CRITICAL SECTION) */}
      <section id="inscricao" className="py-24 bg-zinc-50 relative">
        <div className="absolute top-0 left-0 w-full h-64 bg-emerald-900"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center mb-10">
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4">Faça sua Inscrição</h2>
            <p className="text-xl text-emerald-100">
              Preencha o formulário abaixo para garantir sua participação no Curso 2026 e aproveitar a condição promocional disponível.
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            {/* Urgency Banner */}
            <div className="bg-amber-500 text-zinc-900 font-bold text-center py-3 px-4 rounded-t-2xl shadow-lg flex items-center justify-center gap-2">
              <Clock className="w-5 h-5" />
              20% de desconto válido até 19/04. Garanta sua vaga agora!
            </div>
            
            {/* Form Container */}
            <div className="bg-white rounded-b-2xl shadow-2xl p-4 md:p-8 border border-zinc-200">
              
              {/* GOOGLE FORMS EMBED AREA */}
              <div className="w-full min-h-[600px] bg-zinc-50 rounded-xl border-2 border-dashed border-zinc-300 flex items-center justify-center relative overflow-hidden">
                
                {/* INSTRUCTIONS FOR DEV: Replace this div with the actual iframe */}
                <div className="text-center p-8 text-zinc-500">
                  <BookOpen className="w-12 h-12 mx-auto mb-4 text-zinc-400" />
                  <p className="font-bold mb-2">Área reservada para o Google Forms</p>
                  <p className="text-sm">Cole o código do iframe aqui.</p>
                  <code className="block mt-4 bg-zinc-200 p-2 rounded text-xs text-left overflow-x-auto">
                    &lt;iframe src="LINK_DO_FORMULARIO" width="100%" height="800" frameborder="0" marginheight="0" marginwidth="0"&gt;Carregando…&lt;/iframe&gt;
                  </code>
                </div>

                {/* ACTUAL IFRAME PLACEHOLDER (Uncomment and replace src) */}
                {/* 
                <iframe 
                  src="https://docs.google.com/forms/d/e/YOUR_FORM_ID/viewform?embedded=true" 
                  width="100%" 
                  height="800" 
                  frameBorder="0" 
                  marginHeight={0} 
                  marginWidth={0}
                  className="absolute inset-0 w-full h-full"
                >
                  Carregando…
                </iframe> 
                */}
              </div>
              
              <div className="mt-8 text-center">
                <p className="text-zinc-600 mb-4 font-medium">Após preencher a inscrição, prossiga para o pagamento para garantir seu desconto.</p>
                <button 
                  onClick={scrollToPayment}
                  className="bg-emerald-700 hover:bg-emerald-600 text-white font-bold py-4 px-8 rounded-xl transition-colors w-full sm:w-auto flex items-center justify-center gap-2 mx-auto"
                >
                  Ir para o Passo 2: Pagamento <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. PAYMENT SECTION */}
      <section id="pagamento" className="py-20 bg-zinc-900 border-t border-zinc-800">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto bg-gradient-to-br from-zinc-800 to-zinc-900 rounded-3xl p-8 md:p-12 border border-zinc-700 shadow-2xl text-center relative overflow-hidden">
            {/* Decorative background element */}
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-emerald-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
            <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-amber-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>

            <div className="relative z-10">
              <span className="inline-block bg-emerald-900/50 text-emerald-400 font-bold px-4 py-1.5 rounded-full text-sm mb-6 border border-emerald-500/30">
                2º PASSO
              </span>
              <h2 className="text-4xl md:text-5xl font-black text-white mb-4">PAGAMENTO</h2>
              <p className="text-xl text-amber-400 font-bold mb-8 uppercase tracking-wide">
                Aproveite o desconto de 20% até 19/04
              </p>
              
              <p className="text-zinc-400 mb-10 max-w-lg mx-auto">
                Sua inscrição só será confirmada após a realização do pagamento da matrícula. Clique no botão abaixo para prosseguir de forma segura.
              </p>

              {/* PAYMENT LINK/BUTTON */}
              <a 
                href="#" 
                className="inline-flex items-center justify-center w-full sm:w-auto bg-amber-500 hover:bg-amber-400 text-zinc-900 font-black text-2xl py-5 px-16 rounded-2xl transition-all transform hover:scale-105 shadow-[0_0_30px_rgba(245,158,11,0.3)]"
              >
                PAGAR AGORA
              </a>
              <p className="text-zinc-500 text-sm mt-6 flex items-center justify-center gap-2">
                <ShieldCheck className="w-4 h-4" /> Ambiente 100% seguro
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 12. FAQ */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-zinc-900 mb-4">Perguntas Frequentes</h2>
            <p className="text-lg text-zinc-600">Tire suas dúvidas sobre o Curso de Formação 2026.</p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {[
              { q: "Como faço minha inscrição?", a: "Basta preencher o formulário na seção acima e, em seguida, realizar o pagamento da matrícula no Passo 2 para garantir sua vaga." },
              { q: "Até quando vale o desconto de 20%?", a: "O desconto promocional de 20% na matrícula é válido exclusivamente até o dia 19/04." },
              { q: "Como funciona o curso?", a: "O curso utiliza uma metodologia híbrida pioneira, combinando aulas teóricas online e treinamentos práticos presenciais focados em desenvolvimento real." },
              { q: "Quem pode participar?", a: "Qualquer pessoa interessada em ingressar ou se aperfeiçoar na carreira de arbitragem esportiva, desde que atenda aos requisitos básicos do edital." },
              { q: "Onde acontecem as atividades?", a: "As atividades práticas acontecem em locais designados pela ECAMM na região da Grande Florianópolis." },
              { q: "Como funciona o pagamento?", a: "O pagamento da matrícula é feito online de forma segura. As mensalidades subsequentes serão informadas durante o processo de matrícula." },
              { q: "O curso ajuda no desenvolvimento profissional?", a: "Sim! Mais do que um curso, é uma preparação completa para o futuro na arbitragem, com foco em carreira, técnica e performance." }
            ].map((faq, index) => (
              <div 
                key={index} 
                className="border border-zinc-200 rounded-2xl overflow-hidden transition-all duration-300 hover:border-emerald-300"
              >
                <button
                  onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between bg-white focus:outline-none"
                >
                  <span className="font-bold text-zinc-900 pr-4">{faq.q}</span>
                  <ChevronDown className={`w-5 h-5 text-emerald-600 transition-transform duration-300 ${activeFaq === index ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {activeFaq === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-5 text-zinc-600 leading-relaxed border-t border-zinc-100 pt-4">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. CONTACT & 11. SOCIAL */}
      <section className="py-20 bg-zinc-50 border-t border-zinc-200">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {/* Contact Info */}
            <div>
              <h2 className="text-3xl font-extrabold text-zinc-900 mb-8">Fale Conosco</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-emerald-100 p-3 rounded-xl text-emerald-700 mt-1">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-zinc-900 mb-1">Endereço</h4>
                    <p className="text-zinc-600">R. Cmte. José Ricardo Nunes, 79<br/>Capoeiras, Florianópolis - SC<br/>88070-220</p>
                    <a href="#" className="text-emerald-600 font-semibold text-sm mt-2 inline-block hover:underline">Ver Localização &rarr;</a>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="bg-emerald-100 p-3 rounded-xl text-emerald-700 mt-1">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-zinc-900 mb-1">Telefone / WhatsApp</h4>
                    <p className="text-zinc-600">47 99985-1676</p>
                    <a href="#" className="text-emerald-600 font-semibold text-sm mt-2 inline-block hover:underline">Falar no WhatsApp &rarr;</a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-emerald-100 p-3 rounded-xl text-emerald-700 mt-1">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-zinc-900 mb-1">E-mail</h4>
                    <p className="text-zinc-600">escoladearbitragemsc@gmail.com</p>
                    <a href="mailto:escoladearbitragemsc@gmail.com" className="text-emerald-600 font-semibold text-sm mt-2 inline-block hover:underline">Enviar E-mail &rarr;</a>
                  </div>
                </div>
              </div>
            </div>

            {/* Social */}
            <div className="bg-emerald-900 rounded-3xl p-8 md:p-10 text-white flex flex-col justify-center items-center text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-800 rounded-full mix-blend-multiply filter blur-2xl opacity-50"></div>
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-emerald-700 rounded-full mix-blend-multiply filter blur-2xl opacity-50"></div>
              
              <div className="relative z-10">
                <Instagram className="w-16 h-16 mb-6 mx-auto text-emerald-300" />
                <h3 className="text-2xl font-bold mb-4">Acompanhe a ECAMM nas redes sociais</h3>
                <p className="text-emerald-100 mb-8">Fique por dentro de todas as novidades, bastidores e informações sobre nossos cursos.</p>
                <a 
                  href="#" 
                  className="inline-flex items-center gap-2 bg-white text-emerald-900 font-bold py-3 px-8 rounded-full hover:bg-zinc-100 transition-colors"
                >
                  <Instagram className="w-5 h-5" /> Seguir no Instagram
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 13. FOOTER */}
      <footer className="bg-zinc-950 text-zinc-400 py-12 border-t border-zinc-900">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-4">
              <div className="bg-white/10 p-2.5 rounded-2xl backdrop-blur-md border border-white/10 flex items-center justify-center">
                <img
                  src="https://nadiribeirosalaodebeleza.com.br/wp-content/uploads/2026/03/1.png"
                  alt="Logo ECAMM"
                  className="h-12 w-auto object-contain drop-shadow-md"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <h4 className="text-white font-bold text-lg">ECAMM</h4>
                <p className="text-xs">Escola Catarinense de Arbitragem<br/>Marco Antônio Martins</p>
              </div>
            </div>
            
            <div className="text-center md:text-right text-sm">
              <p className="mb-2">R. Cmte. José Ricardo Nunes, 79 - Capoeiras, Florianópolis - SC</p>
              <p>&copy; {new Date().getFullYear()} ECAMM. Todos os direitos reservados.</p>
            </div>
          </div>
        </div>
      </footer>

      {/* MOBILE STICKY CTA */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/90 backdrop-blur-md border-t border-zinc-200 z-50 md:hidden shadow-[0_-10px_20px_rgba(0,0,0,0.05)]">
        <button
          onClick={scrollToForm}
          className="w-full bg-amber-500 hover:bg-amber-400 text-zinc-900 font-bold py-3.5 px-6 rounded-xl shadow-lg flex items-center justify-center gap-2"
        >
          Inscreva-se Agora <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
