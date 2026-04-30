import { useState } from "react";

export default function CuraMeSite() {
  const [activeTab, setActiveTab] = useState("home");
  const [eventoSelecionado, setEventoSelecionado] = useState(null);
  const [liveSelecionada, setLiveSelecionada] = useState(null);
  const [produtoSelecionado, setProdutoSelecionado] = useState(null);
  const [devocionalSelecionado, setDevocionalSelecionado] = useState(null);

  // NOVO ESTADO PARA O FILTRO DE LIVES (ESTILO IFOOD)
  const [filtroLive, setFiltroLive] = useState("realizadas");

  const [novoTestemunho, setNovoTestemunho] = useState({ nome: "", texto: "" });
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [modalCompra, setModalCompra] = useState({ aberto: false, produto: "", tipo: "", preco: "" });
  const [nomeCliente, setNomeCliente] = useState("");
  const [fotoAmpliada, setFotoAmpliada] = useState(null);

  const totalDeLives = 17;
  const MEU_WHATSAPP = "5528999327018";

  const LINK_GRUPO_WHATSAPP = "https://chat.whatsapp.com/C2jOxXM1Rie1hxwyZDrBq0?mode=gi_t";
  const LINK_GRUPO_WHATSAPP_ORACAO = "https://chat.whatsapp.com/ID80B1oId7lGeuew7SKMz6?mode=gi_t";
  const LINK_INSTAGRAM = "https://www.instagram.com/projeto.curame?utm_source=qr&igsh=bzBxanpidTB1Y3Jz";

  const QR_WHATSAPP_1 = "/qrcode/oracao 3h.jpeg";
  const QR_WHATSAPP_2 = "/qrcode/pcura.jpeg";
  const QR_INSTAGRAM = "/qrcode/instagram.jpeg";


  const dadosDevocionais = {
    "Restaurando minha identidade": {
      subtitulo: "Quem Deus diz que eu sou",
      versiculo: "Salmos 139:14",
      texto: "Em meio às marcas que a vida deixou, Deus me chama pelo nome e me lembra quem eu sou. Não sou definida pelas dores que vivi, nem pelas palavras que um dia me feriram. Sou formada com propósito, tecida com cuidado, pensada com amor. Cada detalhe em mim carrega intenção, cada parte da minha história é vista por Ele. Mesmo o que se quebrou, Ele é capaz de restaurar. Aos poucos, minha identidade é realinhada pela verdade que vem de Deus: sou obra preciosa, única, escolhida e amada.",
      img: "/devocionais/Restaurando minha identidade.png"
    },
    "Curando lembranças dolorosas": {
      subtitulo: "Soltando o passado",
      versiculo: "Isaías 43:18-19",
      texto: "Deus me chama a soltar o que já passou. As lembranças que ainda pesam, as dores que insistem em permanecer — Ele me convida a deixar para trás. Há algo novo nascendo, mesmo que eu ainda não consiga ver por completo. Onde antes havia deserto, Ele faz brotar vida. O passado não define o que está por vir; há promessa, há renovo e há transformação. Minha alma começa a perceber: Deus está fazendo algo novo em mim.",
      img: "/devocionais/Curando lembranças dolorosas.png"
    },
    "Entregando minhas cargas": {
      subtitulo: "Um convite ao descanso",
      versiculo: "Mateus 11:28",
      texto: "Há um convite que ecoa suave no meio do cansaço: 'Venha'. Não é um chamado para quem está forte, mas para quem já não consegue carregar o próprio peso. Ele não exige explicações ou perfeição — apenas abre os braços e oferece descanso. Ali, posso deixar as preocupações, os medos e as dores escondidas. O descanso que Ele oferece não é fuga, é cuidado; não é ausência de lutas, é presença no meio delas.",
      img: "/devocionais/Entregando minhas cargas.png"
    },
    "Libertação da culpa": {
      subtitulo: "Livre pela graça",
      versiculo: "Romanos 8",
      texto: "Em Deus, já não caminho marcada pela condenação, mas envolvida por uma graça que me liberta por dentro. Sou filha, não escrava do medo. Carrego a certeza de que pertenço a Ele, e nada pode me separar desse amor — nem a dor, nem o passado, nem as incertezas do amanhã. O amor que me encontrou é o mesmo que me sustenta e me leva, dia após dia, a viver em liberdade.",
      img: "/devocionais/Libertação da culpa.png"
    },
    "Deus cura o coração ferido": {
      subtitulo: "Restauração profunda",
      versiculo: "Salmo 147:3",
      texto: "Deus toca onde ninguém consegue tocar. Com mãos de amor, Ele recolhe os pedaços do coração ferido e, com paciência, começa a restaurar. Não apressa o processo, não ignora a dor — Ele cuida, trata e cura. Cada ferida é vista e cada rachadura é preenchida com graça. Nada é pequeno demais para o Seu cuidado. Aquilo que estava quebrado vai sendo reconstruído, pois o Deus que cura restaura por completo.",
      img: "/devocionais/Deus cura o coração ferido.png"
    },
    "Deus vê minha dor": {
      subtitulo: "Presença no quebrantamento",
      versiculo: "Salmo 34:18",
      texto: "Há um Deus que se aproxima do coração quebrantado com ternura e presença. Quando a dor silencia a voz e as lágrimas falam por mim, Ele chega — manso, fiel e acolhedor. Ele não se afasta das minhas feridas, Ele se inclina para tocá-las. No lugar da dor, Ele planta cuidado; no vazio, derrama presença. Quando tudo parece desmoronar, é ali que Deus se faz mais perto.",
      img: "/devocionais/Deus ve minha dor.png"
    }
  };

  const carregarFotosCuraMe = (quantidade) => {
    return Array.from({ length: quantidade }, (_, i) => `/eventos/primeira-edicao/ft (${i + 1}).jpeg`);
  };

  const carregarLivesCuraMe = (quantidade) => {
    const dadosBase = [
      { title: "Relacionamento com Deus", desc: "Uma jornada de intimidade e entrega.", ministracao: "Psicóloga Rosilaine", louvor: "Ministério Cura-me", status: "ENCERRADA" },
      { title: "Tema: Rejeição", desc: "Vencendo as marcas do passado através do amor de Cristo.", ministracao: "Equipe Pastoral", louvor: "Banda Local", status: "ENCERRADA" },
      { title: "Cura da Alma", desc: "Encontro focado em restauração emocional.", ministracao: "Convidado Especial", louvor: "Solo Instrumental", status: "ENCERRADA" },
      { title: "Live de Oração", desc: "Momento de intercessão e clamor.", ministracao: "Equipe Cura-me", louvor: "Geral", status: "PROGRAMADA" },
    ];
    return Array.from({ length: quantidade }, (_, i) => ({
      title: dadosBase[i]?.title || `Live Especial #${i + 1}`,
      desc: dadosBase[i]?.desc || "Momento de palavra e oração.",
      ministracao: dadosBase[i]?.ministracao || "Equipe Cura-me",
      louvor: dadosBase[i]?.louvor || "Geral",
      status: dadosBase[i]?.status || (i % 5 === 0 ? "PROGRAMADA" : "ENCERRADA"),
      img: `/lives/live (${i + 1}).jpeg`
    }));
  };

  const dadosEventos = {
    "Setembro Amarelo 💛": {
      local: "Bela Vista - Cachoeiro de Itapemirim",
      data: "Setembro de 2025",
      descricao: "Um encontro especial focado na prevenção e cuidado com a saúde mental das mulheres.",
      comoFoi: "Tivemos um café da manhã comunitário, seguido de dinâmicas de grupo e uma roda de conversa acolhedora.",
      ministrante: "Psicóloga Rosilaine",
      convidados: ["Equipe Cura-me", "Voluntários Locais"],
      fotos: ["/evento-setembro.jpeg"]
    },
    "Eis que Tudo se Fez Novo ✨": {
      local: "Cachoeiro de Itapemirim - ES",
      data: "28 de Junho de 2025",
      descricao: "Primeira edição do encontro presencial do Projeto Cura-me, celebrando novos começos e restauração espiritual.",
      comoFoi: "Um momento histórico de comunhão onde compartilhamos as primeiras sementes do projeto com a comunidade local.",
      ministrante: "Equipe Cura-me",
      convidados: ["Comunidade Local"],
      fotos: carregarFotosCuraMe(27),
    }
  };

  const finalizarCompra = () => {
    if (!nomeCliente.trim()) return alert("Por favor, nos diga seu nome para um atendimento personalizado! 💜");
    const msg = `✨ *Novo Pedido - Projeto Cura-me* ✨\n\n*Cliente:* ${nomeCliente}\n*Produto:* ${modalCompra.produto}\n*Formato:* ${modalCompra.tipo}\n*Valor:* ${modalCompra.preco}\n\nObrigada! Aguardo seu retorno no WhatsApp.`;
    window.open(`https://wa.me/${MEU_WHATSAPP}?text=${encodeURIComponent(msg)}`, "_blank");
    setModalCompra({ aberto: false, produto: "", tipo: "", preco: "" });
    setNomeCliente("");
  };

  const enviarWhatsAppSimples = (assunto, extra = "") => {
    const msg = `✨ *Projeto Cura-me* ✨\n\n*Assunto:* ${assunto}\n*Nome:* ${novoTestemunho.nome || "Visitante"}\n${extra}\n\n💜 Enviado via site.`;
    window.open(`https://wa.me/${MEU_WHATSAPP}?text=${encodeURIComponent(msg)}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-purple-50 font-sans text-gray-800">
      <nav className="bg-white sticky top-0 z-50 border-b border-purple-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-3 flex flex-col md:flex-row items-center justify-between gap-4">
          <img
            src="/logo-transparente.png"
            alt="Logo Projeto Cura-me"
            className="h-12 w-auto object-contain cursor-pointer"
            onClick={() => { setActiveTab("home"); setEventoSelecionado(null); setDevocionalSelecionado(null); }}
          />
          <div className="flex flex-wrap justify-center items-center gap-1">
            {[
              { id: "home", label: "Início" },
              { id: "eventos", label: "Eventos" },
              { id: "devocionais", label: "Devocionais" },
              { id: "lives", label: "Lives" },
              { id: "memorias", label: "Nossa História" },
              { id: "comunidade", label: "Comunidade" },
              { id: "testemunhos", label: "Testemunhos" },
              { id: "loja", label: "Loja" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setEventoSelecionado(null);
                  setMostrarFormulario(false);
                  setLiveSelecionada(null);
                  setProdutoSelecionado(null);
                  setDevocionalSelecionado(null);
                }}
                className={`px-3 py-2 rounded-lg text-[10px] md:text-xs font-semibold transition-all duration-300 uppercase tracking-wider ${activeTab === tab.id ? "bg-purple-600 text-white shadow-sm" : "text-purple-600 hover:bg-purple-50"}`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-12 pb-24 space-y-16">
        {/* INÍCIO */}
        {activeTab === "home" && (
          <div className="space-y-16 animate-in zoom-in duration-700">
            <section className="bg-white rounded-[2rem] shadow-xl border border-purple-100 overflow-hidden flex flex-col md:flex-row items-center">
              <div className="flex-1 p-10 md:p-16 space-y-6 text-center md:text-left">
                <span className="inline-block px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-[10px] font-bold uppercase tracking-widest">
                  Apoio emocional e espiritual
                </span>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-purple-950 leading-tight">
                  você não está sozinha.
                </h1>
                <p className="text-lg md:text-xl text-gray-600 font-normal leading-relaxed max-w-2xl">
                  O Projeto Cura-me é um movimento que nasceu para conduzir mulheres a um lugar de cura, restauração e reencontro com sua verdadeira identidade.
                </p>
                <div className="flex flex-wrap justify-center md:justify-start gap-3 pt-6">
                  <button onClick={() => setActiveTab('eventos')} className="bg-purple-600 text-white px-8 py-3.5 rounded-xl font-bold text-sm hover:bg-purple-700 transition-all shadow-md">Participar dos Encontros</button>
                  <button onClick={() => setActiveTab('devocionais')} className="bg-white text-purple-700 border border-purple-200 px-8 py-3.5 rounded-xl font-bold text-sm hover:bg-purple-50 transition-all">Ver Devocionais</button>
                </div>
              </div>
              <div
                className="w-full md:w-1/2 min-h-[400px] bg-cover bg-center"
                style={{ backgroundImage: "url('/banner-cura.avif')", clipPath: "polygon(15% 0, 100% 0, 100% 100%, 0% 100%)" }}
              ></div>
            </section>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-purple-50 text-center space-y-4">
                <div className="text-3xl">✨</div>
                <h4 className="text-xl font-bold text-purple-900 uppercase tracking-tight">Nossa Missão</h4>
                <p className="text-sm text-gray-500 font-normal leading-relaxed">Levar mulheres a experimentarem a cura emocional, espiritual e física através da presença de Deus.</p>
              </div>
              <div className="bg-purple-600 p-8 rounded-[2rem] shadow-xl text-center space-y-4 transform md:-translate-y-4">
                <div className="text-3xl">💖</div>
                <h4 className="text-xl font-bold text-white uppercase tracking-tight">Nossa Visão</h4>
                <p className="text-sm text-purple-50 font-normal leading-relaxed">Ver mulheres restauradas, fortalecidas e posicionadas, vivendo plenamente o seu propósito.</p>
              </div>
              <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-purple-50 text-center space-y-4">
                <div className="text-3xl">🌿</div>
                <h4 className="text-xl font-bold text-purple-900 uppercase tracking-tight">Um Refúgio</h4>
                <p className="text-sm text-gray-500 font-normal leading-relaxed">Um espaço seguro onde cada mulher pode se permitir parar, respirar e ser cuidada pelo amor de Deus.</p>
              </div>
            </div>
          </div>
        )}

        {/* EVENTOS */}
        {activeTab === "eventos" && (
          <section className="bg-white p-10 md:p-14 rounded-[2rem] shadow-xl border border-purple-100 flex flex-col md:flex-row justify-between items-center gap-10 text-center md:text-left animate-in slide-in-from-bottom duration-500">
            <div className="space-y-4 max-w-2xl">
              <span className="inline-block px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-[10px] font-black uppercase tracking-widest">Próximo Encontro 2026</span>
              <h2 className="text-4xl font-black text-gray-950 leading-snug">Bálsamo de Gileade</h2>
              <div className="text-gray-600 font-semibold text-base space-y-1">
                <p>📅 <strong className="text-purple-700">11 de Julho</strong> | 🕒 08h às 16h</p>
                <p>📍 Sítio Pedra da Gruta</p>
              </div>
            </div>
            <button onClick={() => window.open("https://docs.google.com/forms/d/e/1FAIpQLSdC04UjBXL8GjwsApVzKX2Sh6xFALfs9ykSOdNOazvsOEs7zA/viewform", "_blank")} className="bg-purple-600 text-white px-5 py-3 rounded-xl font-bold text-md hover:bg-purple-700 shadow-lg transition-all">GARANTIR VAGA ✨</button>
          </section>
        )}

        {/* DEVOCIONAIS */}
        {activeTab === "devocionais" && (
          <section className="animate-in slide-in-from-bottom duration-700 space-y-10">
            {!devocionalSelecionado ? (
              <>
                <div className="text-center space-y-3">
                  <h3 className="text-3xl font-bold text-purple-950">Devocionais Diários</h3>
                  <p className="text-gray-500 italic max-w-xl mx-auto">Um momento de pausa para nutrir sua alma com a Palavra.</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                  {Object.keys(dadosDevocionais).map((titulo) => (
                    <div key={titulo} onClick={() => setDevocionalSelecionado(titulo)} className="bg-white p-4 rounded-2xl shadow-md hover:shadow-xl transition-all border border-purple-100 cursor-pointer group">
                      <div className="overflow-hidden rounded-2xl mb-4 h-44 bg-purple-50 flex items-center justify-center">
                        <img
                          src={dadosDevocionais[titulo].img}
                          className="w-full h-full object-contain p-2 group-hover:scale-105 transition-all opacity-90"
                          alt={titulo}
                        />
                      </div>
                      <h4 className="text-lg font-bold text-purple-900">{titulo}</h4>
                      <p className="text-xs text-gray-500 mt-1 uppercase tracking-widest font-bold">{dadosDevocionais[titulo].subtitulo}</p>
                      <button className="mt-4 text-[10px] font-black text-purple-600 uppercase border-b-2 border-purple-100 hover:border-purple-600 transition-all">Ler Devocional →</button>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="max-w-3xl mx-auto bg-white rounded-[2rem] shadow-2xl border border-purple-100 overflow-hidden animate-in fade-in duration-500">
                <div className="relative h-64 w-full">
                  <img src={dadosDevocionais[devocionalSelecionado].img} className="w-full h-full object-cover" alt="Capa" />
                  <div className="absolute inset-0 bg-gradient-to-t from-white via-white/20 to-transparent"></div>
                  <button onClick={() => setDevocionalSelecionado(null)} className="absolute top-6 left-6 bg-white/80 backdrop-blur-sm text-purple-600 px-4 py-2 rounded-lg font-bold text-xs shadow-md hover:bg-white z-10">← VOLTAR</button>
                </div>
                <div className="px-8 pb-16 -mt-12 relative z-10 space-y-8">
                  <div className="text-center space-y-2">
                    <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">Pão Diário</span>
                    <h2 className="text-4xl font-bold text-purple-950 leading-tight">{devocionalSelecionado}</h2>
                    <p className="text-purple-400 font-bold italic">{dadosDevocionais[devocionalSelecionado].versiculo}</p>
                  </div>
                  <div className="prose prose-purple mx-auto">
                    <p className="text-lg text-gray-600 leading-relaxed text-justify first-letter:text-5xl first-letter:font-bold first-letter:text-purple-600 first-letter:mr-3 first-letter:float-left">
                      {dadosDevocionais[devocionalSelecionado].texto}
                    </p>
                  </div>
                  <div className="pt-10 border-t border-purple-50 text-center">
                    <p className="text-sm text-gray-400">Que esta palavra guarde o seu coração hoje.</p>
                    <button onClick={() => setDevocionalSelecionado(null)} className="mt-6 bg-purple-50 text-purple-600 px-8 py-3 rounded-xl font-bold text-xs hover:bg-purple-100 transition-all">CONCLUIR LEITURA ✨</button>
                  </div>
                </div>
              </div>
            )}
          </section>
        )}

        {/* LIVES */}
        {activeTab === "lives" && (
          <section className="space-y-10 animate-in fade-in duration-700">
            <div className="text-center space-y-6">
              <h3 className="text-3xl font-black text-purple-950">Nossas Lives</h3>

              {/* FILTROS */}
              <div className="flex justify-center gap-3 overflow-x-auto pb-2 px-4">
                <button
                  onClick={() => setFiltroLive("realizadas")}
                  className={`px-6 py-2.5 rounded-full font-black text-[10px] uppercase tracking-wider transition-all border ${filtroLive === "realizadas"
                    ? "bg-purple-600 text-white border-purple-600 shadow-md shadow-purple-100 scale-105"
                    : "bg-white text-gray-400 border-gray-100 hover:border-purple-200"
                    }`}
                >
                  Gravações (Já foram)
                </button>
                <button
                  onClick={() => setFiltroLive("futuras")}
                  className={`px-6 py-2.5 rounded-full font-black text-[10px] uppercase tracking-wider transition-all border ${filtroLive === "futuras"
                    ? "bg-purple-600 text-white border-purple-600 shadow-md shadow-purple-100 scale-105"
                    : "bg-white text-gray-400 border-gray-100 hover:border-purple-200"
                    }`}
                >
                  Programação (Vem por aí)
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {carregarLivesCuraMe(totalDeLives)
                .filter(live => {
                  if (filtroLive === "realizadas") return live.status === "ENCERRADA";
                  return live.status === "PROGRAMADA" || live.status === "EM BREVE";
                })
                .map((live, idx) => (
                  <div key={idx} onClick={() => setLiveSelecionada(live)} className="bg-white p-4 rounded-2xl shadow-md border border-purple-100 group hover:shadow-lg transition-all relative flex flex-col cursor-pointer animate-in zoom-in duration-300">
                    <div className={`absolute top-6 right-6 z-10 backdrop-blur-md text-white px-3 py-1 rounded-full flex items-center gap-1.5 border border-white/20 ${live.status === "ENCERRADA" ? "bg-gray-900/70" : "bg-purple-600/90"}`}>
                      <div className={`w-1.5 h-1.5 rounded-full ${live.status === "ENCERRADA" ? "bg-gray-400" : "bg-green-400 animate-pulse"}`}></div>
                      <span className="text-[9px] font-black uppercase tracking-tighter">{live.status}</span>
                    </div>
                    {/* Container da imagem com fundo suave e sem cortes */}
                    <div className="overflow-hidden rounded-2xl mb-4 h-48 bg-purple-50/50 flex items-center justify-center">
                      <img
                        src={live.img}
                        className="w-full h-full object-contain p-2 group-hover:scale-105 transition-all opacity-90 group-hover:opacity-100"
                        alt={live.title}
                      />
                    </div>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-[10px] font-black text-purple-500 uppercase tracking-widest">{live.status === "ENCERRADA" ? "Gravação" : "Agenda"}</span>
                      <span className="text-gray-300">|</span>
                      <span className="text-[10px] font-bold text-gray-400 uppercase">{live.status === "ENCERRADA" ? "Finalizada" : "Em breve"}</span>
                    </div>
                    <h4 className="text-lg font-black text-purple-900 mt-1">{live.title}</h4>
                    <p className="text-[10px] text-gray-400 font-bold uppercase mt-1">Clique para ver detalhes</p>
                    <button className="w-full mt-5 py-2.5 bg-purple-50 text-purple-600 rounded-xl text-[10px] font-black uppercase group-hover:bg-purple-600 group-hover:text-white transition-all shadow-sm">Ver Detalhes</button>
                  </div>
                ))}
            </div>

            {/* MENSAGEM CASO O FILTRO ESTEJA VAZIO */}
            {carregarLivesCuraMe(totalDeLives).filter(live => (filtroLive === "realizadas" ? live.status === "ENCERRADA" : live.status !== "ENCERRADA")).length === 0 && (
              <div className="text-center py-20 bg-white rounded-[3rem] border-2 border-dashed border-purple-100">
                <p className="text-gray-400 font-bold text-sm uppercase tracking-widest">Nenhuma live encontrada para este filtro. ✨</p>
              </div>
            )}

            {liveSelecionada && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-purple-950/40 backdrop-blur-sm animate-in fade-in duration-300">
                <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300 border border-purple-100">
                  <div className="relative h-64 overflow-hidden">
                    <img src={liveSelecionada.img} className="w-full h-full object-cover cursor-zoom-in hover:scale-105 transition-transform duration-500" alt={liveSelecionada.title} onClick={() => setFotoAmpliada(liveSelecionada.img)} />
                    <button onClick={() => setLiveSelecionada(null)} className="absolute top-4 right-4 bg-black/20 hover:bg-black/40 backdrop-blur-md text-white w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all z-10">✕</button>
                  </div>
                  <div className="p-8">
                    <div className="flex flex-wrap gap-2 mb-4">
                      <span className="bg-purple-100 text-purple-600 px-3 py-1 rounded-full text-[10px] font-black uppercase flex items-center gap-1">🎙️ {liveSelecionada.ministracao}</span>
                      <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-[10px] font-black uppercase flex items-center gap-1">🎵 {liveSelecionada.louvor}</span>
                    </div>
                    <h3 className="text-2xl font-black text-purple-950 mb-3">{liveSelecionada.title}</h3>
                    <p className="text-gray-600 leading-relaxed italic">"{liveSelecionada.desc}"</p>
                    <button onClick={() => setLiveSelecionada(null)} className="w-full mt-8 py-4 bg-purple-600 text-white rounded-2xl font-black uppercase tracking-tighter hover:bg-purple-700 transition-all shadow-lg shadow-purple-200">Fechar Detalhes</button>
                  </div>
                </div>
              </div>
            )}
          </section>
        )}

        {/* NOSSA HISTÓRIA */}
        {activeTab === "memorias" && (
          <section className="animate-in slide-in-from-bottom duration-700 space-y-10">
            {!eventoSelecionado ? (
              <>
                <div className="text-center space-y-3">
                  <h3 className="text-3xl font-black text-purple-950">Nossas Memórias</h3>
                  <p className="text-gray-500 italic max-w-xl mx-auto">Clique em um evento para ver os detalhes e fotos.</p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { img: "/eventos/setembro-amarelo/evento-setembro.jpeg", title: "Setembro Amarelo 💛", info: "Bela Vista - 2025" },
                    { img: "/eventos/primeira-edicao/primeira-edicao.jpeg", title: "Eis que Tudo se Fez Novo ✨", info: "28 de Junho - 2025" }
                  ].map((memo, i) => (
                    <div key={i} onClick={() => setEventoSelecionado(memo.title)} className="bg-white p-3 rounded-xl shadow-md transform hover:-rotate-1 transition-all border border-purple-50 cursor-pointer group">
                      <img src={memo.img} className="w-full h-40 object-cover rounded-lg group-hover:opacity-80 transition-all" alt={memo.title} />
                      <p className="text-[11px] font-black text-center mt-3 text-purple-800 tracking-tight">{memo.title}</p>
                      <p className="text-[9px] font-bold text-center mt-0.5 text-gray-400 uppercase tracking-widest">{memo.info}</p>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="bg-white rounded-[2rem] shadow-2xl border border-purple-100 overflow-hidden animate-in fade-in duration-500">
                <div className="relative h-64 md:h-80 w-full">
                  <img src={dadosEventos[eventoSelecionado].fotos[0]} className="w-full h-full object-cover" alt="Capa" />
                  <div className="absolute inset-0 bg-gradient-to-t from-purple-950/80 to-transparent"></div>
                  <button onClick={() => setEventoSelecionado(null)} className="absolute top-6 left-6 bg-white text-purple-600 px-4 py-2 rounded-lg font-bold text-xs shadow-lg hover:bg-purple-50 z-10">← VOLTAR</button>
                  <div className="absolute bottom-8 left-8 text-white">
                    <h2 className="text-3xl font-black">{eventoSelecionado}</h2>
                    <p className="text-sm opacity-90">{dadosEventos[eventoSelecionado].data} • {dadosEventos[eventoSelecionado].local}</p>
                  </div>
                </div>
                <div className="p-8 md:p-12 grid grid-cols-1 md:grid-cols-3 gap-10">
                  <div className="md:col-span-2 space-y-6">
                    <div>
                      <h4 className="text-purple-700 font-black uppercase text-xs tracking-widest mb-2">Sobre o Evento</h4>
                      <p className="text-gray-600 leading-relaxed">{dadosEventos[eventoSelecionado].descricao}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4 pt-4">
                      {dadosEventos[eventoSelecionado].fotos.map((f, idx) => (
                        <img key={idx} src={f} className="rounded-xl shadow-sm border border-purple-50 h-40 w-full object-cover cursor-pointer hover:scale-[1.02] transition-all" alt="Galeria" onClick={() => setFotoAmpliada(f)} />
                      ))}
                    </div>
                  </div>
                  <div className="bg-purple-50 p-6 rounded-2xl h-fit space-y-6">
                    <div>
                      <h4 className="text-purple-400 font-black uppercase text-[10px] mb-2">Ministrante</h4>
                      <p className="text-purple-900 font-bold">{dadosEventos[eventoSelecionado].ministrante}</p>
                    </div>
                    <div>
                      <h4 className="text-purple-400 font-black uppercase text-[10px] mb-2">Convidados</h4>
                      <ul className="text-sm text-gray-700 space-y-1">
                        {dadosEventos[eventoSelecionado].convidados.map((c, i) => <li key={i}>✨ {c}</li>)}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </section>
        )}

        {/* COMUNIDADE */}
        {activeTab === "comunidade" && (
          <section className="max-w-6xl mx-auto animate-in slide-in-from-bottom duration-700">
            <div className="bg-white rounded-[3rem] shadow-xl border border-purple-100 overflow-hidden flex flex-col md:flex-row">
              <div className="md:w-1/3 p-10 md:p-14 bg-purple-600 text-white flex flex-col justify-center space-y-6 text-center md:text-left">
                <span className="text-[10px] font-black uppercase tracking-[0.3em] opacity-70">Faça Parte</span>
                <h3 className="text-3xl font-bold leading-tight">Caminhe com a gente.</h3>
                <p className="text-purple-100 text-sm leading-relaxed font-light">Escolha um dos nossos grupos ou siga nosso perfil para receber conteúdos diários de cura e restauração.</p>
              </div>

              <div className="md:w-2/3 p-10 md:p-14 bg-white flex flex-col justify-center space-y-12">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">
                  <div className="flex flex-col items-center space-y-4">
                    <div className="p-4 bg-purple-50 rounded-[2rem] border border-purple-100/50">
                      <img src={QR_WHATSAPP_1} alt="WhatsApp 1" className="w-32 h-32 object-contain" />
                    </div>
                    <div className="text-center">
                      <p className="text-[10px] font-black text-purple-900 uppercase tracking-widest">Grupo Projeto Cura</p>
                      <a href={LINK_GRUPO_WHATSAPP} target="_blank" rel="noreferrer" className="text-[9px] font-bold text-purple-400 hover:text-purple-700 transition-colors">LINK DIRETO ➜</a>
                    </div>
                  </div>
                  <div className="flex flex-col items-center space-y-4">
                    <div className="p-4 bg-purple-50 rounded-[2rem] border border-purple-100/50">
                      <img src={QR_WHATSAPP_2} alt="WhatsApp 2" className="w-32 h-32 object-contain" />
                    </div>
                    <div className="text-center">
                      <p className="text-[10px] font-black text-purple-900 uppercase tracking-widest">Grupo Propósito Oração 3H</p>
                      <a href={LINK_GRUPO_WHATSAPP_ORACAO} target="_blank" rel="noreferrer" className="text-[9px] font-bold text-purple-400 hover:text-purple-700 transition-colors">LINK DIRETO ➜</a>
                    </div>
                  </div>
                  <div className="flex flex-col items-center space-y-4">
                    <div className="p-4 bg-purple-50 rounded-[2rem] border border-purple-100/50">
                      <img src={QR_INSTAGRAM} alt="Instagram" className="w-32 h-32 object-contain" />
                    </div>
                    <div className="text-center">
                      <p className="text-[10px] font-black text-purple-900 uppercase tracking-widest">Instagram</p>
                      <a href={LINK_INSTAGRAM} target="_blank" rel="noreferrer" className="text-[9px] font-bold text-purple-400 hover:text-purple-700 transition-colors">VISITAR PERFIL ➜</a>
                    </div>
                  </div>
                </div>
                <div className="h-px bg-gradient-to-r from-transparent via-purple-100 to-transparent w-full"></div>
                <p className="text-center text-[9px] text-gray-300 font-medium uppercase tracking-[0.4em]">Projeto Cura-me • Comunidade de Apoio</p>
              </div>
            </div>
          </section>
        )}

        {/* LOJA */}
        {activeTab === "loja" && (
          <section className="space-y-10 animate-in fade-in">
            <div className="text-center">
              <h3 className="text-3xl font-black text-purple-950">Nossa Loja</h3>
              <p className="text-gray-500 max-w-xl mx-auto mt-2">Recursos para sua jornada de cura.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {[
                { name: "Devocional Na Tua Orla", desc: "Um guia diário de 30 dias para te aproximar do coração de Deus através de reflexões profundas.", prices: { pdf: "R$ 34,90", fisico: "R$ 49,90" }, img: "/produtos/produto-devocional.jpeg", hasPdf: true },
                { name: "No Caminho da Cura", desc: "Livro focado em restauração emocional e superação de traumas sob a ótica cristã.", prices: { fisico: "R$ 49,90" }, img: "/produtos/produto-devocional1.jpeg", hasPdf: false }
              ].map((p, i) => (
                <div key={i} onClick={() => setProdutoSelecionado(p)} className="bg-white p-5 rounded-2xl shadow-lg border border-purple-100 flex flex-col group cursor-pointer hover:shadow-xl transition-all">
                  <div className="overflow-hidden rounded-xl mb-4 h-56 relative">
                    {p.hasPdf && <span className="absolute top-2 left-2 bg-green-500 text-white text-[9px] font-black px-2 py-1 rounded-full z-10">PDF</span>}
                    <img src={p.img} className="w-full h-full object-cover group-hover:scale-105 transition-all" alt={p.name} />
                  </div>
                  <h3 className="font-black text-xl text-gray-900">{p.name}</h3>
                  <div className="mt-auto pt-4">
                    <button className="w-full py-2.5 bg-purple-50 text-purple-600 rounded-xl text-[10px] font-black uppercase group-hover:bg-purple-600 group-hover:text-white transition-all">Ver Detalhes</button>
                  </div>
                </div>
              ))}
            </div>
            {produtoSelecionado && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-purple-950/40 backdrop-blur-sm animate-in fade-in duration-300">
                <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300 border border-purple-100">
                  <div className="relative h-64 overflow-hidden">
                    <img src={produtoSelecionado.img} className="w-full h-full object-cover cursor-zoom-in hover:scale-105 transition-transform duration-500" alt={produtoSelecionado.name} onClick={() => setFotoAmpliada(produtoSelecionado.img)} />
                    <button onClick={() => setProdutoSelecionado(null)} className="absolute top-4 right-4 bg-black/20 hover:bg-black/40 backdrop-blur-md text-white w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all z-10">✕</button>
                  </div>
                  <div className="p-8">
                    <h3 className="text-2xl font-black text-purple-950 mb-3">{produtoSelecionado.name}</h3>
                    <p className="text-gray-600 leading-relaxed mb-6">{produtoSelecionado.desc}</p>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-4 bg-purple-50 rounded-2xl border border-purple-100">
                        <div>
                          <p className="text-[10px] font-black text-purple-400 uppercase">Livro Físico</p>
                          <p className="text-xl font-black text-purple-700">{produtoSelecionado.prices.fisico}</p>
                        </div>
                        <button onClick={() => setModalCompra({ aberto: true, produto: produtoSelecionado.name, tipo: "FÍSICO", preco: produtoSelecionado.prices.fisico })} className="bg-purple-600 text-white px-6 py-2 rounded-xl font-bold text-xs hover:bg-purple-700 transition-all shadow-md">COMPRAR</button>
                      </div>
                      {produtoSelecionado.hasPdf && (
                        <div className="flex items-center justify-between p-4 bg-green-50 rounded-2xl border border-green-100">
                          <div>
                            <p className="text-[10px] font-black text-green-500 uppercase">Versão Digital (PDF)</p>
                            <p className="text-xl font-black text-green-700">{produtoSelecionado.prices.pdf}</p>
                          </div>
                          <button onClick={() => setModalCompra({ aberto: true, produto: produtoSelecionado.name, tipo: "PDF", preco: produtoSelecionado.prices.pdf })} className="bg-green-600 text-white px-6 py-2 rounded-xl font-bold text-xs hover:bg-green-700 transition-all shadow-md">COMPRAR</button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </section>
        )}

        {/* TESTEMUNHOS */}
        {activeTab === "testemunhos" && (
          <section className="animate-in fade-in duration-700 space-y-12">
            <div className="text-center space-y-4">
              <span className="inline-block px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-[10px] font-black uppercase tracking-widest">Vozes de Cura</span>
              <h3 className="text-4xl font-black text-purple-950">Histórias que Inspiram</h3>
              <p className="text-gray-500 max-w-2xl mx-auto italic">"Onde transformamos dores em propósitos."</p>
              {!mostrarFormulario ? (
                <button onClick={() => setMostrarFormulario(true)} className="mt-6 bg-purple-600 text-white px-8 py-3 rounded-full font-bold text-sm shadow-lg hover:bg-purple-700 transition-all transform hover:scale-105 uppercase tracking-wider">Contar minha história ✨</button>
              ) : (
                <button onClick={() => setMostrarFormulario(false)} className="mt-6 text-purple-400 font-bold text-xs underline uppercase tracking-widest hover:text-purple-600">Voltar para os testemunhos</button>
              )}
            </div>
            {mostrarFormulario && (
              <div className="max-w-2xl mx-auto bg-white p-8 rounded-[2rem] shadow-2xl border border-purple-100 animate-in slide-in-from-top duration-500">
                <h4 className="text-xl font-black text-purple-900 mb-6 text-center">Seu relato é uma luz 💡</h4>
                <div className="space-y-4">
                  <div>
                    <label className="text-[10px] font-black text-purple-400 uppercase ml-2 mb-1 block">Seu Nome</label>
                    <input value={novoTestemunho.nome} onChange={(e) => setNovoTestemunho({ ...novoTestemunho, nome: e.target.value })} placeholder="Ex: Maria Silva" className="w-full p-4 rounded-2xl bg-purple-50 border-2 border-transparent focus:border-purple-200 outline-none transition-all" />
                  </div>
                  <div>
                    <label className="text-[10px] font-black text-purple-400 uppercase ml-2 mb-1 block">Sua Jornada</label>
                    <textarea value={novoTestemunho.texto} onChange={(e) => setNovoTestemunho({ ...novoTestemunho, texto: e.target.value })} placeholder="Compartilhe sua experiência..." rows="4" className="w-full p-4 rounded-2xl bg-purple-50 border-2 border-transparent focus:border-purple-200 outline-none transition-all resize-none" />
                  </div>
                  <button onClick={() => { enviarWhatsAppSimples("Testemunho", novoTestemunho.texto); setMostrarFormulario(false); }} className="w-full bg-purple-600 text-white py-5 rounded-2xl font-black text-sm shadow-xl hover:bg-purple-700 transition-all uppercase tracking-widest">Enviar Relato via WhatsApp</button>
                </div>
              </div>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-6">
              {[
                { nome: "Ana Paula", texto: "Participar do Setembro Amarelo mudou minha perspectiva sobre a vida. Me senti acolhida e amada.", data: "Outubro/2025" },
                { nome: "Carla Oliveira", texto: "As lives são meu bálsamo semanal. A palavra da psicóloga Rosilaine fala direto ao coração.", data: "Janeiro/2026" },
                { nome: "Juliana Santos", texto: "O devocional tem sido meu guia diário. Gratidão ao Projeto Cura-me por tanto cuidado.", data: "Fevereiro/2026" }
              ].map((t, idx) => (
                <div key={idx} className="bg-white p-8 rounded-[2rem] shadow-sm border border-purple-50 relative group hover:shadow-md transition-all">
                  <div className="absolute -top-4 -left-2 text-6xl text-purple-100 font-serif opacity-50 group-hover:text-purple-200">“</div>
                  <div className="relative space-y-4">
                    <p className="text-gray-600 italic leading-relaxed text-sm">"{t.texto}"</p>
                    <div className="pt-4 border-t border-purple-50 flex items-center justify-between">
                      <span className="font-black text-purple-900 text-xs uppercase tracking-widest">{t.nome}</span>
                      <span className="text-[10px] text-gray-400 font-bold">{t.data}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* MODAIS GERAIS */}
      {modalCompra.aberto && (
        <div className="fixed inset-0 bg-purple-950/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white p-8 rounded-2xl shadow-2xl max-w-sm w-full space-y-6 text-center border border-purple-100 animate-in zoom-in">
            <h3 className="text-xl font-black text-gray-950">Como podemos te chamar?</h3>
            <p className="text-xs text-gray-500">Pedido: <strong className="text-purple-700">{modalCompra.produto}</strong></p>
            <input autoFocus value={nomeCliente} onChange={(e) => setNomeCliente(e.target.value)} placeholder="Seu nome" className="w-full p-4 rounded-lg bg-purple-50 border border-purple-100 text-center font-bold text-lg" />
            <div className="flex gap-2">
              <button onClick={() => setModalCompra({ aberto: false })} className="flex-1 py-3 text-gray-400 font-bold text-sm">Voltar</button>
              <button onClick={finalizarCompra} className="flex-[2] bg-purple-600 text-white py-3 rounded-lg font-bold text-sm">FINALIZAR PEDIDO</button>
            </div>
          </div>
        </div>
      )}

      {fotoAmpliada && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-md z-[110] flex items-center justify-center p-4 cursor-zoom-out" onClick={() => setFotoAmpliada(null)}>
          <div className="relative max-w-5xl w-full h-full flex items-center justify-center">
            <button className="absolute top-0 right-0 text-white text-5xl p-6 hover:text-purple-400 transition-colors"> &times; </button>
            <img src={fotoAmpliada} className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl animate-in zoom-in duration-300" alt="Foto ampliada" />
          </div>
        </div>
      )}

      <footer className="bg-white border-t border-purple-100 py-10 px-6 text-center space-y-6">
        <img src="/logo-transparente.png" alt="Logo" className="h-10 mx-auto grayscale opacity-50" />
        <div className="text-purple-300 font-black text-[9px] tracking-[0.5em] uppercase italic">© 2026 PROJETO CURA-ME</div>
        <p className="text-[10px] text-gray-400 max-w-lg mx-auto leading-relaxed">Suporte emocional e espiritual em Cachoeiro de Itapemirim, ES.</p>
      </footer>
    </div>
  );
}