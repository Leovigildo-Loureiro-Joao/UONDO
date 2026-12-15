import { BiSupport } from "react-icons/bi";
import { FcOnlineSupport } from "react-icons/fc";
import { motion } from 'motion/react'
import {
    FiPlus,
    FiMessageSquare,
    FiCheckSquare,
    FiArrowRight,
    FiCheck,
    FiShield,
    FiStar,
    FiGrid,
    FiHeadphones,
    FiUser,
  } from "react-icons/fi";

  import { LuCrown } from "react-icons/lu";
import { Link } from "react-router-dom";


  /* ─────────────────────────────────────────────
     Como Funciona
  ───────────────────────────────────────────── */
  function ComoFunciona() {
    const steps = [
      {
        icon: <FiPlus className="w-7 h-7 text-gray-600" />,
        title: "1. Abra o chamado",
        desc: "Descreva seu problema com o máximo de detalhes. Nossa equipe analisará sua solicitação.",
      },
      {
        icon: <FiMessageSquare className="w-7 h-7 text-gray-600" />,
        title: "2. Acompanhe o atendimento",
        desc: "Acompanhe o status do seu chamado em tempo real e receba atualizações da equipe técnica.",
      },
      {
        icon: <FiCheckSquare className="w-7 h-7 text-gray-600" />,
        title: "3. Receba o relatório técnico",
        desc: "Ao final do atendimento, você receberá um relatório com as ações realizadas e orientações.",
      },
    ];

    const clienteItems = [
      "Faça login e abra seus chamados",
      "Atendimento prioritário",
      "Acompanhamento especializado",
      "Relatórios e histórico completos",
    ];

    const avulsoItems = [
      "Abra um chamado sem login",
      "Atendimento conforme disponibilidade",
      "Solução eficiente e profissional",
      "Pagamento por serviço realizado",
    ];

    return (
      <motion.section
        id="servico"
        className="bg-white py-10 pb-20"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.46 }}
      >
       

        <div className="w-screen mx-auto justify-center flex flex-wrap flex-col lg:flex-row gap-6 mt-10">
           {/* Title */}
        <div>
          <div className="flex items-center gap-3 w-screen mx-auto mb-8 max-w-96">
          <hr className="flex-1 border-gray-300" />
          <h2 className="text-lg font-semibold text-gray-700 whitespace-nowrap">
            Como funciona
          </h2>
          <hr className="flex-1 border-gray-300" />
        </div>
          {/* Steps */}
          <div>
            <div className="flex flex-col sm:flex-row justify-center items-center w-[1400px] gap-10 flex-1">
            {steps.map((step, i) => (
              <div key={i} className="flex items-center gap-2 flex-1 max-w-[375px]">
                <div className="flex flex-col justify-center items-start gap-2 flex-1">
                  <div className="flex items-start gap-2 ">
                    <div className="border border-gray-300 h-fit rounded p-2 bg-white">
                      {step.icon}
                    </div>
                   <div className="flex flex-col">
                    <p className="text-lg font-semibold text-gray-800">
                      {step.title}
                    </p>
                    <p className="text-sm text-gray-500 leading-relaxed">
                      {step.desc}
                    </p>
                   </div>
                  </div>

                </div>
                {i < steps.length - 1 && (
                  <FiArrowRight className="w-4 h-4 text-gray-400 mt-3 shrink-0" />
                )}
              </div>
            ))}
          </div>
          </div>
        </div>

          {/* Divider */}
          <div className="hidden lg:block w-px  bg-gray-200 self-stretch" />

           <div className="flex max-w-[850px] mt-10 w-full shadow-md p-5 gap-x-5 pb-10">
           {/* Clientes com plano mensal */}
           <div className="flex justify-center items-center gap-5">
            <div className="bg-carbonlight/70 p-3 rounded-full">
            <LuCrown className="w-8 h-8  text-white     " />
            </div>
            <div className="flex-1 max-w-[350px]">
              <div className="flex items-center gap-2 mb-3">

                <h3 className="text-lg font-semibold text-gray-800">
                  Clientes com plano mensal
                </h3>
              </div>
              <ul className="space-y-1 mb-4">
                {clienteItems.map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-base text-gray-600">
                    <FiCheck className="w-3.5 h-3.5 text-green-600 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
                <Link to={"/auth"}>
                   <button className="w-full flex items-center justify-center gap-2 border border-gray-800 rounded-full py-2 px-4 text-xs font-medium text-gray-800 hover:bg-gray-800 hover:text-white transition-colors">
                    <FiUser className="w-3.5 h-3.5" />
                    Entrar como cliente
                  </button>
                </Link>
            </div>
           </div>


            {/* VS badge */}
            <div className="flex lg:flex-col items-center justify-center">
              <span className="text-sm font-bold text-white bg-carbonlight rounded-full w-8 h-8 flex items-center justify-center">
                VS
              </span>
            </div>

            {/* Atendimento avulso */}
            <div className="flex justify-center items-center gap-5">
            <div className="bg-gray-300 p-3 rounded-full">
            <BiSupport className="w-8 h-8 text-gray-900" />
            </div>

            <div className="flex-1 max-w-[350px]">

              <div className="flex items-center gap-2 mb-3">

                <h3 className="text-lg font-semibold text-gray-800">
                  Atendimento avulso
                </h3>
              </div>
              <ul className="space-y-1 mb-4">
                {avulsoItems.map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-base text-gray-600">
                    <FiCheck className="w-3.5 h-3.5 text-green-600 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <button className="w-full flex items-center justify-center gap-2 border border-gray-800 rounded-full py-2 px-4 text-xs font-medium text-gray-800 hover:bg-gray-800 hover:text-white transition-colors">
                <FiPlus className="w-3.5 h-3.5" />
                Abrir atendimento avulso
              </button>
              </div>
            </div>

           </div>
          </div>
      </motion.section>
    );
  }

  /* ─────────────────────────────────────────────
     Nossos Planos de Suporte
  ───────────────────────────────────────────── */
  function Planos() {
    const planos = [
      {
        icon: <FiShield className="w-7 h-7 text-carbon/60 m-4" />,
        bg: "bg-green-50",
        title: "Essencial",
        desc: "Ideal para pequenas empresas que precisam de suporte confiável.",
        items: ["Atendimento remoto", "Horário comercial", "Relatórios básicos"],
        price: "A partir de 25.000 Kz / mês",
      },
      {
        icon: <FiStar className="w-7 h-7 m-4 text-carbon/60" />,
        bg: "bg-green-50",
        title: "Profissional",
        desc: "Mais agilidade e cobertura para negócios em crescimento.",
        items: [
          "Atendimento prioritário",
          "Suporte remoto e presencial",
          "Relatórios detalhados",
        ],
        price: "A partir de 50.000 Kz / mês",
      },
      {
        icon: <FiGrid className="w-7 h-7 m-4 text-carbon/60" />,
        bg: "bg-green-50",
        title: "Estrutural",
        desc: "Solução completa para empresas que não podem parar.",
        items: [
          "Atendimento prioritário 24/7",
          "Gestor de conta dedicado",
          "Relatórios avançados e SLA",
        ],
        price: "A partir de 100.000 Kz / mês",
      },
    ];

    return (
      <motion.section
        id="planos"
        className="bg-gray-50 py-10 px-6"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.46 }}
      >
        <div className="flex flex-wrap gap-10 justify-center items-end">
          <div >
              {/* Title */}
              <div className="flex items-center gap-3 max-w-lg mx-auto mb-8">
                <hr className="flex-1 border-gray-300" />
                <h2 className="text-lg font-semibold text-gray-700 whitespace-nowrap">
                  Nossos planos de suporte
                </h2>
                <hr className="flex-1 border-gray-300" />
              </div>

              <div className="max-w-fit mx-auto flex flex-col lg:flex-row gap-5">
                {/* Plan cards */}
                {planos.map((plano, i) => (
                  <div
                    key={i}
                    className="flex-1 bg-white max-w-96 rounded-xl border border-gray-200 p-5 flex  gap-3"
                  >
                    <div className={`w-14 h-14 rounded-full  bg-carbon/10 flex items-center justify-center`}>
                      {plano.icon}
                    </div>
                  <div className="flex flex-col gap-3">
                    <div>
                      <h3 className="text-base font-semibold text-gray-800">
                        {plano.title}
                      </h3>
                      <p className="text-sm text-gray-500 mt-1">{plano.desc}</p>
                    </div>
                    <ul className="space-y-1 flex-1">
                      {plano.items.map((item, j) => (
                        <li
                          key={j}
                          className="flex items-center gap-2 text-sm text-gray-600"
                        >
                          <FiCheck className="w-3.5 h-3.5 text-green-600 shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <p className="text-xs font-semibold text-gray-700 border-t border-gray-100">
                      {plano.price}
                    </p>
                  </div>
                  
                  </div>
                ))}
              </div>
          </div>
          {/* CTA card */}
          <div className="flex-1 max-h-[250px] min-h-[220px] bg-white rounded-xl min-w-[450px] max-w-[500px] border border-gray-200 p-5 flex flex-col justify-center gap-4">
            <div className="flex items-center gap-5">
              <div className="rounded-[100%] bg-carbon/10 mx-5">
                <BiSupport className="w-16 h-16 text-gray-800 m-5 shrink-0 " />
              </div>
             <div className="flex flex-col gap-4">
               <div>
                <h3 className="text-base font-semibold text-gray-800">
                  Precisa de um plano personalizado?
                </h3>
                <p className="text-sm text-gray-500 mt-1">
                  Fale com nossa equipe e encontre a melhor solução para o seu
                  negócio.
                </p>
              </div>
              <button className="w-full flex items-center justify-center gap-2 border border-gray-800 rounded-full py-2 px-4 text-sm font-medium text-gray-800 hover:bg-gray-800 hover:text-white transition-colors">
              <FiMessageSquare className="w-4 h-4" />
              Falar com consultor
            </button>
             </div>
            </div>
            
          </div>
        
        </div>
        

          
      </motion.section>
    );
  }

  /* ─────────────────────────────────────────────
     Export principal
  ───────────────────────────────────────────── */
  export default function SupportSections() {
    return (
      <main className="font-sans ">
        <ComoFunciona />
        <Planos />
      </main>
    );
  }