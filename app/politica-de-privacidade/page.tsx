import { OG_IMAGE } from "@/lib/seo";
import { PageLayout } from "@/components/PageLayout";

export const metadata = {
  title: "Política de Privacidade",
  description:
    "Política de Privacidade da Trade Manager: como coletamos, usamos e protegemos dados pessoais no Trade+.",
  alternates: { canonical: "/politica-de-privacidade" },
  openGraph: {
    title: "Política de Privacidade | Trade Manager",
    description:
      "Política de Privacidade da Trade Manager: como coletamos, usamos e protegemos dados pessoais no Trade+.",
    url: "/politica-de-privacidade",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    images: [OG_IMAGE.url],
  },
};

const sections = [
  {
    title: "1. Introdução",
    content: `A Trade Manager Soluções em Trade Marketing Ltda. ("Trade Manager", "nós") está comprometida com a proteção da privacidade dos dados pessoais tratados por meio de seu produto. Esta Política de Privacidade descreve quais dados coletamos, como os utilizamos, com quem os compartilhamos e quais são os direitos dos titulares.

Esta Política se aplica ao produto Trade+, composto pela plataforma web (web.trademanager.com.br) e pelo aplicativo móvel Trade+, utilizados por empresas de Trade Marketing e pelos promotores de vendas em campo.

Esta Política também se aplica ao atendimento da Trade Manager pelo WhatsApp, a clientes e interessados em qualquer um dos nossos produtos.`,
  },
  {
    title: "2. Dados Coletados",
    content: `2.1. Dados de Cadastro Corporativo
Coletamos os seguintes dados das empresas e administradores que contratam nossos serviços:
• Nome completo do responsável
• E-mail corporativo
• Telefone de contato
• CNPJ e razão social da empresa

2.2. Dados dos Promotores (usuários do app)
• Nome e e-mail (para criação de conta no aplicativo)
• Dados de geolocalização (GPS) coletados durante check-in e check-out nas lojas
• Fotografias registradas na entrada e saída de cada visita
• Horários de início e término das visitas

2.3. Dados Operacionais
• Produtos conferidos, preços, lotes e datas de validade registrados durante as visitas
• Histórico de visitas realizadas por loja e promotor
• Informações sobre o dispositivo móvel (modelo, sistema operacional, versão do app)

2.4. Dados de Uso da Plataforma
• Logs de acesso (IP, data e hora, páginas acessadas)
• Cookies de sessão e preferências

2.5. Atendimento pelo WhatsApp
Quando você conversa com a Trade Manager pelo WhatsApp, tratamos:
• Nome de perfil, número de telefone e, quando houver, nome de usuário do WhatsApp
• Mensagens trocadas, com data, hora e situação de entrega e leitura
• Fotos, áudios, vídeos, documentos, contatos e localização que você decidir enviar
• O anúncio que deu origem à conversa, quando ela começa por um anúncio

Pedimos que você não envie senhas, dados de cartão ou dados sensíveis, como os de saúde, por esse canal.`,
  },
  {
    title: "3. Finalidade do Tratamento",
    content: `Os dados coletados são tratados para as seguintes finalidades:

• Prestação do serviço contratado: gerenciar usuários, lojas, produtos e roteiros de visitas;
• Verificação de presença: confirmar que o promotor esteve fisicamente na loja por meio de geolocalização e foto;
• Geração de relatórios: fornecer à empresa contratante informações sobre a execução do Trade Marketing;
• Suporte técnico: identificar e corrigir problemas na plataforma;
• Comunicação: enviar notificações sobre o serviço, atualizações e faturas;
• Atendimento pelo WhatsApp: responder dúvidas, prestar suporte, apresentar nossos produtos a quem nos procurou e tratar de teste, contratação e mensalidade;
• Cumprimento de obrigações legais.`,
  },
  {
    title: "4. Base Legal",
    content: `O tratamento dos dados pessoais pela Trade Manager se fundamenta nas seguintes bases legais previstas na LGPD (Lei n.º 13.709/2018):

• Execução de contrato: para os dados necessários à prestação do serviço contratado;
• Consentimento: para dados de geolocalização e fotografias dos promotores, cujo consentimento deve ser obtido pela empresa contratante;
• Legítimo interesse: para melhorias da plataforma, segurança e prevenção a fraudes;
• Atendimento pelo WhatsApp: execução de contrato ou de procedimentos preliminares a ele, a pedido do titular, e legítimo interesse para manter o histórico do atendimento. Mensagens de divulgação só são enviadas a quem concordou em recebê-las, e você pode pedir para parar a qualquer momento, na própria conversa;
• Cumprimento de obrigação legal: quando exigido por autoridade competente.`,
  },
  {
    title: "5. Compartilhamento de Dados",
    content: `Não vendemos dados pessoais a terceiros. Os dados podem ser compartilhados apenas nas seguintes situações:

• Com a empresa contratante: os gestores têm acesso aos dados operacionais gerados pelos promotores vinculados à sua conta;
• Com prestadores de serviço: empresas que nos auxiliam na hospedagem, infraestrutura de nuvem, processamento de pagamentos e suporte técnico, todos sujeitos a obrigações contratuais de confidencialidade;
• Com a Meta, responsável pelo WhatsApp: as mensagens passam pela Plataforma do WhatsApp Business, sujeita também às políticas da Meta;
• Com o provedor de hospedagem do nosso sistema de atendimento, cujos servidores ficam nos Estados Unidos. Essa transferência internacional segue as regras da LGPD;
• Por obrigação legal: quando exigido por lei, regulamento ou decisão judicial.`,
  },
  {
    title: "6. Armazenamento e Segurança",
    content: `6.1. Os dados são armazenados em servidores seguros, com criptografia em trânsito (TLS) e em repouso.

6.2. Adotamos controles de acesso baseados em funções (RBAC), monitoramento de atividades suspeitas e auditorias periódicas de segurança.

6.3. Em caso de incidente de segurança que possa causar risco aos titulares, notificaremos a Autoridade Nacional de Proteção de Dados (ANPD) e os titulares afetados conforme prazo legal.`,
  },
  {
    title: "7. Retenção de Dados",
    content: `• Dados de conta ativa: mantidos durante toda a vigência do contrato.
• Dados operacionais (visitas, fotos, geolocalização): mantidos por até 2 (dois) anos após o registro, salvo obrigação legal que exija prazo maior.
• Após o encerramento do contrato: os dados são mantidos por até 90 (noventa) dias para exportação, após o qual são excluídos de forma segura.
• Conversas pelo WhatsApp: mantidas por até 1 (um) ano após a última mensagem, salvo obrigação legal que exija prazo maior. Você pode pedir a exclusão antes disso pelo e-mail privacidade@trademanager.com.br.`,
  },
  {
    title: "8. Cookies",
    content: `Utilizamos cookies essenciais para o funcionamento da plataforma web (autenticação, preferências de idioma e sessão). Não utilizamos cookies de rastreamento publicitário.

O usuário pode configurar seu navegador para bloquear cookies, mas isso pode impedir o correto funcionamento de algumas funcionalidades da plataforma.`,
  },
  {
    title: "9. Direitos dos Titulares",
    content: `Nos termos da LGPD, os titulares de dados pessoais têm direito a:

• Confirmar a existência de tratamento de seus dados;
• Acessar os dados que possuímos sobre eles;
• Corrigir dados incompletos, inexatos ou desatualizados;
• Solicitar a anonimização, bloqueio ou eliminação de dados desnecessários;
• Obter informações sobre o compartilhamento de dados;
• Revogar o consentimento quando aplicável.

Para exercer esses direitos, entre em contato pelo e-mail: privacidade@trademanager.com.br.`,
  },
  {
    title: "10. Alterações nesta Política",
    content: `Esta Política poderá ser atualizada periodicamente. Notificaremos alterações relevantes por e-mail cadastrado ou por aviso na plataforma com antecedência mínima de 15 (quinze) dias.`,
  },
  {
    title: "11. Contato",
    content: `Dúvidas sobre esta Política de Privacidade podem ser enviadas para:

E-mail: privacidade@trademanager.com.br
Encarregado de Proteção de Dados (DPO): a definir
Endereço: R. Manoel Felipe, 108, Sala 3, Buritis, Boa Vista – RR, CEP 69.309-170`,
  },
];

export default function PrivacidadePage() {
  return (
    <PageLayout>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-[#EA580C]">
            Legal
          </span>
          <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#111827]">
            Política de Privacidade
          </h1>
          <p className="mt-3 text-sm text-gray-500">
            Última atualização: 30 de dezembro de 2026
          </p>
          <p className="mt-4 text-gray-600 leading-relaxed">
            Esta Política descreve como a Trade Manager coleta, usa, armazena e
            protege os dados pessoais de seus usuários, em conformidade com a
            Lei Geral de Proteção de Dados (LGPD — Lei n.º 13.709/2018).
          </p>
        </div>

        <nav className="mb-10 p-5 bg-[#FFF7ED] border border-[#EBE8E4] rounded-xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[#EA580C] mb-3">
            Sumário
          </p>
          <ol className="space-y-1">
            {sections.map((s) => (
              <li key={s.title}>
                <a
                  href={`#${s.title.replace(/\s+/g, "-").toLowerCase()}`}
                  className="text-sm text-gray-700 hover:text-[#EA580C] transition-colors"
                >
                  {s.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="space-y-10">
          {sections.map((s) => (
            <section
              key={s.title}
              id={s.title.replace(/\s+/g, "-").toLowerCase()}
            >
              <h2 className="text-lg font-bold text-[#111827] mb-3">
                {s.title}
              </h2>
              <div className="text-sm text-gray-600 leading-relaxed whitespace-pre-line">
                {s.content}
              </div>
            </section>
          ))}
        </div>
      </div>
    </PageLayout>
  );
}
