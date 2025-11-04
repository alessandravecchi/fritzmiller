
"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Globe2,
  Landmark,
  Layers,
  LineChart,
  Map,
  Network,
  Rocket,
  ShieldCheck,
  Sparkles,
  Target,
  Users2,
  CheckCircle2,
  FileText,
  Handshake,
  Building2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

/**
 * Fritz Müller × Cuidatoria — Landing Page (single-file)
 * Stack: Next.js (App Router), TailwindCSS, shadcn/ui, Framer Motion, Lucide Icons
 * Palette: teal #2FB7AD, orange #F4A520, gold #D4AF37, ink #0F1C1C
 *
 * ➤ Save as: app/page.tsx
 * ➤ Image assets (PNG) in /public:
 *   - /icone-cuidatoria.png
 *   - /equipe/aline-pascale.png
 *   - /equipe/alessandra-vecchi.png
 *   - /equipe/neusa-coelho.png
 *   - /equipe/rafael-cesar.png
 */

const palette = {
  teal: "#2FB7AD",
  orange: "#F4A520",
  gold: "#D4AF37",
  ink: "#0F1C1C",
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

export default function FritzMullerLanding() {
  return (
    <main className="min-h-screen bg-white text-ink" style={{ color: palette.ink }}>
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
          <div className="flex items-center gap-2">
            <a
              href="https://cuidatoria.com.br/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2"
            >
              <img
                src="/icone-cuidatoria.png"
                alt="Cuidatoria"
                className="h-8 w-8 rounded-lg"
              />
              <span className="text-lg font-semibold">
                Cuidatoria × Fundação Fritz Müller
              </span>
            </a>
          </div>
          <nav className="hidden items-center gap-6 md:flex">
            <a href="#painel" className="text-sm text-gray-700 hover:text-black">
              Painel Territorial
            </a>
            <a href="#ecossistema" className="text-sm text-gray-700 hover:text-black">
              Ecossistema
            </a>
            <a href="#programa30" className="text-sm text-gray-700 hover:text-black">
              Programa 30 anos
            </a>
            <a href="#planos" className="text-sm text-gray-700 hover:text-black">
              Modelos
            </a>
            <a href="#faq" className="text-sm text-gray-700 hover:text-black">
              FAQ
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <a href="#contato">
              <Button className="rounded-xl" style={{ backgroundColor: palette.teal }}>
                Fale conosco
              </Button>
            </a>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden border-b bg-[radial-gradient(60%_60%_at_80%_-10%,rgba(47,183,173,0.12),transparent),radial-gradient(50%_50%_at_-10%_20%,rgba(212,175,55,0.10),transparent)]">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-6 py-16 md:grid-cols-2">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp as any}
          >
            <Badge className="bg-black/90 text-white">Parceria Estratégica</Badge>
            <h1 className="mt-4 text-3xl font-bold sm:text-4xl md:text-5xl">
              Inteligência territorial e inovação social para celebrar 30 anos da{" "}
              <span style={{ color: palette.teal }}>Fundação Fritz Müller</span>
            </h1>
            <p className="mt-4 text-gray-700">
              Um hub de dados do Terceiro Setor, com tecnologia Cuidatoria, para posicionar
              Santa Catarina como referência nacional em transparência, cooperação e impacto.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#demo">
                <Button className="rounded-xl px-5" style={{ backgroundColor: palette.teal }}>
                  Ver demo do Painel <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </a>
              <a href="#planos">
                <Button variant="outline" className="rounded-xl border-gray-300 px-5">
                  Modelos e orçamento
                </Button>
              </a>
            </div>
            <div className="mt-6 flex items-center gap-4 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4" />
                Governança MROSC
              </div>
              <div className="flex items-center gap-2">
                <LineChart className="h-4 w-4" />
                ODS & ESG
              </div>
              <div className="flex items-center gap-2">
                <Network className="h-4 w-4" />
                Integração API
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="relative rounded-2xl border bg-white p-4 shadow-xl">
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  {
                    icon: Map,
                    title: "Mapa de OSCs",
                    desc:
                      "Georreferenciamento em SC com filtros por CAE, ODS e governança.",
                  },
                  {
                    icon: BarChart3,
                    title: "Indicadores-chave",
                    desc: "Captação, público atendido, governança e transparência.",
                  },
                  {
                    icon: Layers,
                    title: "Maturidade (Dialogics)",
                    desc: "Diagnóstico alinhado ao MROSC com raio‑X por instituição.",
                  },
                  {
                    icon: FileText,
                    title: "Editais Inteligentes",
                    desc: "Leitura e matching com chamadas públicas e privadas.",
                  },
                ].map((item, i) => (
                  <Card key={i} className="rounded-2xl border-gray-200">
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <item.icon className="mt-1 h-5 w-5" style={{ color: palette.orange }} />
                        <div>
                          <h3 className="font-semibold">{item.title}</h3>
                          <p className="text-sm text-gray-600">{item.desc}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* PAINEL TERRITORIAL */}
      <section id="painel" className="mx-auto max-w-6xl px-6 py-16">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeUp as any}
        >
          <div className="flex items-center gap-2">
            <Globe2 className="h-5 w-5" style={{ color: palette.teal }} />
            <h2 className="text-2xl font-semibold sm:text-3xl">
              Painel Territorial do Terceiro Setor Catarinense
            </h2>
          </div>
          <p className="mt-2 max-w-3xl text-gray-700">
            Plataforma viva com mapas, dashboards e séries históricas que consolidam dados públicos
            e colaborativos. Versão pública para transparência e versão gestora para decisões
            estratégicas da Fundação.
          </p>
        </motion.div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {[
            {
              icon: Map,
              title: "Mapa interativo",
              desc: "Camadas por município, área de atuação, ODS e perfil jurídico.",
            },
            {
              icon: LineChart,
              title: "Métricas de impacto",
              desc: "Beneficiários, captação, governança, voluntariado e compliance.",
            },
            {
              icon: ShieldCheck,
              title: "Score de transparência",
              desc: "Cuidatoria Score OSC com lacunas e trilhas de melhoria.",
            },
          ].map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <Card className="h-full rounded-2xl border-gray-200">
                <CardContent className="p-6">
                  <f.icon className="h-6 w-6" style={{ color: palette.teal }} />
                  <h3 className="mt-3 text-lg font-semibold">{f.title}</h3>
                  <p className="text-sm text-gray-600">{f.desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div id="demo" className="mt-8 rounded-2xl border bg-gray-50 p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h4 className="text-lg font-semibold">Demonstração guiada</h4>
              <p className="text-sm text-gray-600">
                Veja o funcionamento do Painel Territorial e as integrações com Dialogics e Edital
                Certo.
              </p>
            </div>
            <div className="flex gap-2">
              <a href="https://dialogics.vercel.app/" target="_blank" rel="noreferrer">
                <Button variant="outline" className="rounded-xl">
                  Ver Dialogics
                </Button>
              </a>
              <a
                href="https://edital-certo.cuidatoria.com.br/"
                target="_blank"
                rel="noreferrer"
              >
                <Button className="rounded-xl" style={{ backgroundColor: palette.orange }}>
                  Ver Edital Certo
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ECOSSISTEMA */}
      <section id="ecossistema" className="mx-auto max-w-6xl px-6 py-16">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeUp as any}
        >
          <div className="flex items-center gap-2">
            <Network className="h-5 w-5" style={{ color: palette.orange }} />
            <h2 className="text-2xl font-semibold sm:text-3xl">Ecossistema Cuidatoria integrado</h2>
          </div>
          <p className="mt-2 max-w-3xl text-gray-700">
            Ferramentas que se conectam para acelerar governança, captação e decisão. Painel
            Territorial + Dialogics + Edital Certo + Cuidatoria 360° (dashboard unificado).
          </p>
        </motion.div>

        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {[
            {
              icon: Layers,
              title: "Dialogics",
              desc:
                "Diagnóstico de maturidade com plano de ação alinhado ao MROSC.",
            },
            {
              icon: FileText,
              title: "Edital Certo",
              desc:
                "Leitura automática de PDFs e portais; extração de requisitos; alerta de aderência; geração de minutas e checklists.",
            },
            {
              icon: LineChart,
              title: "Cuidatoria 360°",
              desc:
                "Relatórios e métricas consolidadas em um único painel executivo.",
            },
          ].map((a, i) => (
            <Card key={i} className="rounded-2xl border-gray-200">
              <CardContent className="p-6">
                <a.icon className="h-6 w-6" style={{ color: palette.orange }} />
                <h3 className="mt-3 text-lg font-semibold">{a.title}</h3>
                <p className="text-sm text-gray-600">{a.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* PROGRAMA 30 ANOS */}
      <section id="programa30" className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex items-center gap-2">
          <Landmark className="h-5 w-5" style={{ color: palette.gold }} />
          <h2 className="text-2xl font-semibold sm:text-3xl">
            Programa “Fritz Müller 30 Anos — Impacto que Transforma”
          </h2>
        </div>
        <p className="mt-2 max-w-3xl text-gray-700">
          Um legado digital e social com campanha comemorativa, relatório de impacto, fórum de
          inovação e certificação de parceiros do impacto.
        </p>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {[
            {
              icon: Building2,
              title: "Landing & storytelling",
              desc:
                "Timeline interativa, cases, depoimentos e biblioteca de evidências.",
            },
            {
              icon: Handshake,
              title: "Selo Parceiro do Impacto",
              desc:
                "Certificação anual para empresas, governos e OSCs engajadas.",
            },
            {
              icon: Rocket,
              title: "Fórum Catarinense de Impacto",
              desc:
                "Evento híbrido com curadoria Cuidatoria + Fundação.",
            },
            {
              icon: CheckCircle2,
              title: "Relatório de Impacto 2026",
              desc:
                "Dados do Painel Territorial e ODS para prestação de contas ESG.",
            },
          ].map((b, i) => (
            <Card key={i} className="rounded-2xl border-gray-200">
              <CardContent className="p-6">
                <b.icon className="h-6 w-6" style={{ color: palette.gold }} />
                <h3 className="mt-3 text-lg font-semibold">{b.title}</h3>
                <p className="text-sm text-gray-600">{b.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* MÉTRICAS */}
      <section className="border-y bg-gray-50 py-16">
        <div className="mx-auto grid max-w-6xl gap-6 px-6 md:grid-cols-4">
          {[
            { k: "+1.000", v: "OSCs mapeadas", i: Users2 },
            { k: "R$ 1 mi", v: "potencial de captação", i: LineChart },
            { k: "+30", v: "menções em mídia", i: Sparkles },
            { k: "12 meses", v: "para consolidar o legado", i: Target },
          ].map((m, i) => (
            <div key={i} className="rounded-2xl border bg-white p-6 text-center">
              <m.i className="mx-auto h-6 w-6" style={{ color: palette.teal }} />
              <div className="mt-2 text-2xl font-semibold">{m.k}</div>
              <div className="text-sm text-gray-600">{m.v}</div>
            </div>
          ))}
        </div>
      </section>

      {/* MODELOS FINANCEIROS */}
      <section id="planos" className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex items-center gap-2">
          <LineChart className="h-5 w-5" style={{ color: palette.teal }} />
          <h2 className="text-2xl font-semibold sm:text-3xl">Modelos financeiros</h2>
        </div>
        <p className="mt-2 max-w-3xl text-gray-700">
          Escolha o formato ideal ou combine: cooperação com captação, licenciamento corporativo +
          educação e hub de inovação social.
        </p>

        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          {[
            {
              title: "Cooperação com Captação",
              price: "R$ 45 mil",
              items: [
                "Financiamento via leis/incentivos e parceiros",
                "Gestão compartilhada Fundação + Cuidatoria",
                "Branding conjunto em plataformas e eventos",
              ],
              accent: palette.teal,
            },
            {
              title: "Licenciamento + Educação",
              price: "R$ 180 mil / ano",
              items: [
                "Painel Territorial + Dialogics + Edital Certo",
                "Trilhas de capacitação (online/presencial)",
                "Relatórios semestrais de impacto",
              ],
              accent: palette.orange,
            },
            {
              title: "Hub de Inovação Social",
              price: "R$ 350 mil",
              items: [
                "Chamada pública de projetos",
                "Mentorias (Semente → Raiz → Floresta)",
                "Relatório e mostra de resultados",
              ],
              accent: palette.gold,
            },
          ].map((p, i) => (
            <Card key={i} className="rounded-2xl border-gray-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">{p.title}</h3>
                  <Badge style={{ backgroundColor: p.accent, color: "#0F1C1C" }}>{p.price}</Badge>
                </div>
                <ul className="mt-4 space-y-2 text-sm text-gray-700">
                  {p.items.map((it, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4" style={{ color: p.accent }} />
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6">
                  <a href="#contato">
                    <Button className="w-full rounded-xl" style={{ backgroundColor: p.accent }}>
                      Quero este modelo
                    </Button>
                  </a>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* ROADMAP */}
      <section className="mx-auto max-w-6xl px-6 pb-16">
        <div className="flex items-center gap-2">
          <Target className="h-5 w-5" style={{ color: palette.orange }} />
          <h2 className="text-2xl font-semibold sm:text-3xl">Roadmap em 90 dias</h2>
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {[
            {
              step: "Fase 1 — Alinhamento",
              desc: "MOU, workshop de indicadores, escopo do Painel e integrações.",
            },
            {
              step: "Fase 2 — MVP do Painel",
              desc: "Mapa de OSCs + métricas-chave + score de transparência inicial.",
            },
            {
              step: "Fase 3 — Lançamento",
              desc:
                "Campanha 30 anos + site comemorativo + agenda do Fórum de Impacto.",
            },
          ].map((r, i) => (
            <Card key={i} className="rounded-2xl border-gray-200">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold">{r.step}</h3>
                <p className="text-sm text-gray-600">{r.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="border-t bg-gray-50">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5" style={{ color: palette.teal }} />
            <h2 className="text-2xl font-semibold sm:text-3xl">Perguntas frequentes</h2>
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {[
              {
                q: "Como os dados do Painel são atualizados?",
                a:
                  "Integrações com bases públicas e coleta colaborativa; validação por amostragem; atualização mensal (ou quinzenal no licenciamento).",
              },
              {
                q: "O Dialogics gera plano de melhoria?",
                a:
                  "Sim. O diagnóstico entrega uma trilha priorizada por dimensão do MROSC, indicando documentos, processos e capacitações.",
              },
              {
                q: "Como funciona o Edital Certo?",
                a:
                  "Leitura automática de PDFs e portais; extração de requisitos; alerta de aderência; geração de minutas e checklists.",
              },
              {
                q: "É possível customizar o design para os 30 anos?",
                a:
                  "Sim. Identidade co-branded e página comemorativa com timeline, cases e biblioteca de evidências.",
              },
            ].map((f, i) => (
              <div key={i} className="rounded-2xl border bg-white p-6">
                <h3 className="font-semibold">{f.q}</h3>
                <p className="mt-1 text-sm text-gray-600">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EQUIPE */}
      <section id="equipe" className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex items-center gap-2">
          <Users2 className="h-5 w-5" style={{ color: palette.teal }} />
          <h2 className="text-2xl font-semibold sm:text-3xl">Equipe Cuidatoria</h2>
        </div>
        <p className="mt-2 max-w-3xl text-gray-700">
          Uma equipe multidisciplinar que une tecnologia, gestão e impacto social para transformar o
          Terceiro Setor.
        </p>
        <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              name: "Aline Pascale",
              role: "CEO",
              img: "/equipe/aline-pascale.png",
              bio:
                "Profissional com 30+ anos em negócios de impacto; professora/mentora e especialista em estratégia e expansão.",
            },
            {
              name: "Alessandra Vecchi",
              role: "CTO",
              img: "/equipe/alessandra-vecchi.png",
              bio:
                "+10 anos em impacto, cultura e tecnologia; especialista em Leis de Incentivo; cria produtos de dados e IA para o 3º setor.",
            },
            {
              name: "Neusa Coelho",
              role: "CSO",
              img: "/equipe/neusa-coelho.png",
              bio:
                "+15 anos em impacto socioambiental; lidera estratégia e comunidades; forte articulação e curadoria para escalar iniciativas.",
            },
            {
              name: "Rafael César",
              role: "Inteligência de Mercado",
              img: "/equipe/rafael-cesar.png",
              bio:
                "Analista de dados; inteligência de mercado e posicionamento institucional/ESG.",
            },
          ].map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <Card className="rounded-2xl border-gray-200 text-center">
                <CardContent className="p-6">
                  <img
                    src={p.img}
                    alt={p.name}
                    className="mx-auto h-48 w-48 rounded-full object-cover shadow-md transition-transform duration-300 hover:scale-105"
                  />
                  <h3 className="mt-4 text-lg font-semibold">{p.name}</h3>
                  <p className="text-sm text-gray-600">{p.role}</p>
                  <p className="mt-2 text-sm text-gray-600">{p.bio}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CONTATO */}
      <section id="contato" className="mx-auto max-w-6xl px-6 py-16">
        <div className="rounded-2xl border bg-white p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold sm:text-3xl">
                Vamos cocriar este legado?
              </h2>
              <p className="mt-2 max-w-2xl text-gray-700">
                Apresentamos a demo, alinhamos o escopo e seguimos para um piloto rápido com alto
                valor público e institucional.
              </p>
            </div>
            <div className="flex gap-3">
              <a href="https://cuidatoria.com.br/" target="_blank" rel="noreferrer">
                <Button variant="outline" className="rounded-xl">
                  cuidatoria.com.br
                </Button>
              </a>
              <a href="mailto:acolhimento@cuidatoria.com.br">
                <Button className="rounded-xl" style={{ backgroundColor: palette.teal }}>
                  acolhimento@cuidatoria.com.br
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t bg-white py-8">
        <div className="mx-auto max-w-6xl px-6 text-sm text-gray-600">
          © 2026 Cuidatoria • Florianópolis / SC • +55 (48) 9983-2081 • Parceria com Fundação Fritz Müller
        </div>
      </footer>
    </main>
  );
}






