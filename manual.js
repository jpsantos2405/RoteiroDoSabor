document.querySelectorAll(".accordion").forEach(btn => {

    btn.addEventListener("click", function () {

        this.classList.toggle("active");

        let panel = this.nextElementSibling;

        if (panel.style.maxHeight) {
            panel.style.maxHeight = null;
        } else {
            panel.style.maxHeight = panel.scrollHeight + "px";
        }
    });

});

function carregarConteudo(modulo) {

    if(window.innerWidth < 900){

    sidebar.classList.remove("active");
    overlay.classList.remove("active");

}

    const conteudo = document.getElementById("conteudo");

    const dados = {

comunidade: `
<div class="card">

    <h1>🤝 Comunidade Roteiro do Sabor</h1>

    <p>
        A Comunidade Roteiro do Sabor é um espaço criado para conectar
        empreendedores, produtores de alimentos, gestores, estudantes e
        profissionais da gastronomia que buscam crescer através da troca
        de experiências e do aprendizado coletivo.
    </p>

    <p>
        Mais do que um grupo, é uma rede de apoio onde você pode compartilhar
        desafios, encontrar soluções, criar conexões e acompanhar conteúdos
        que ajudam no desenvolvimento do seu negócio.
    </p>

    <h3>🎯 O que você encontra na comunidade?</h3>

    <ul>
        <li>Troca de experiências entre empreendedores.</li>
        <li>Dicas práticas de gestão gastronômica.</li>
        <li>Discussões sobre custos e precificação.</li>
        <li>Networking e parcerias.</li>
        <li>Conteúdos exclusivos e novidades da plataforma.</li>
        <li>Suporte colaborativo para desafios do dia a dia.</li>
    </ul>

    <h3>🚀 Benefícios da Participação</h3>

    <ul>
        <li>Aprenda com experiências reais.</li>
        <li>Amplie sua rede de contatos.</li>
        <li>Descubra oportunidades de negócio.</li>
        <li>Compartilhe conhecimentos e boas práticas.</li>
        <li>Fortaleça sua jornada empreendedora.</li>
    </ul>

    <h3>💡 Para quem é a comunidade?</h3>

    <ul>
        <li>Restaurantes</li>
        <li>Lanchonetes</li>
        <li>Confeitarias</li>
        <li>Food Trucks</li>
        <li>Buffets e Eventos</li>
        <li>Microempreendedores (MEI)</li>
        <li>Profissionais e estudantes da área</li>
    </ul>

    <div class="community-highlight">
        <div>👥 Networking</div>
        <div>💬 Troca de Experiências</div>
        <div>📈 Crescimento Colaborativo</div>
        <div>🚀 Oportunidades de Negócio</div>
    </div>

    <h3>📲 Entre Agora</h3>

    <p>
        Escaneie o QR Code abaixo e faça parte da Comunidade Roteiro do Sabor.
        Conecte-se com outros empreendedores e acelere o crescimento do seu negócio.
    </p>

    <div class="qr-container">
        <img src="imagens/qr-code.png"
             alt="QR Code Comunidade Roteiro do Sabor"
             class="qr-code">
    </div>

    <p class="text-center">
        <strong>Juntos transformamos conhecimento em resultados.</strong>
    </p>

</div>
`,
        empreendedorismo: `
<div class="card">

    <h1>🍽️ Introdução ao Empreendedorismo Gastronômico</h1>

    <p>
        Empreender na gastronomia vai muito além de cozinhar bem. Um negócio
        gastronômico de sucesso exige planejamento, gestão financeira,
        conhecimento do mercado e capacidade de entregar uma experiência
        consistente ao cliente.
    </p>

    <p>
        Muitos empreendedores iniciam suas operações com foco apenas na
        produção dos alimentos e acabam enfrentando dificuldades por falta
        de organização administrativa. O empreendedor gastronômico precisa
        enxergar seu estabelecimento como uma empresa completa.
    </p>

    <h3>📌 O que é Empreendedorismo Gastronômico?</h3>

    <p>
        É o processo de criar, desenvolver e administrar negócios ligados
        à alimentação, como restaurantes, hamburguerias, cafeterias,
        pizzarias, food trucks, buffets e empresas de eventos.
    </p>

    <h3>🎯 Pilares Fundamentais</h3>

    <ul>
        <li>Planejamento Estratégico</li>
        <li>Controle Financeiro</li>
        <li>Marketing e Divulgação</li>
        <li>Padronização de Processos</li>
        <li>Experiência do Cliente</li>
        <li>Gestão de Pessoas</li>
    </ul>

    <h3>⚠️ Erros Mais Comuns</h3>

    <ul>
        <li>Abrir sem plano de negócios.</li>
        <li>Não controlar custos.</li>
        <li>Misturar finanças pessoais e empresariais.</li>
        <li>Não padronizar receitas.</li>
        <li>Ignorar feedbacks dos clientes.</li>
    </ul>

    <h3>✅ Checklist Inicial</h3>

    <ul>
        <li>Definir público-alvo.</li>
        <li>Escolher nicho de mercado.</li>
        <li>Calcular investimento inicial.</li>
        <li>Planejar estrutura operacional.</li>
        <li>Criar plano de marketing.</li>
    </ul>

    <h3>🎥 Vídeo Complementar</h3>

    <div class="video-container">
        <iframe
            src="https://www.youtube.com/embed/plzzPBSw0JQ"
            title="Empreendedorismo Gastronômico"
            allowfullscreen>
        </iframe>
    </div>

</div>`,

        financeiro: `
<div class="card">

    <h1>💰 Gestão Financeira e Indicadores</h1>

    <p>
        A gestão financeira é um dos pilares mais importantes para a
        sobrevivência de qualquer negócio gastronômico. Muitos
        estabelecimentos fecham não por falta de clientes, mas por não
        possuírem controle adequado dos custos.
    </p>

    <p>
        Acompanhar indicadores permite identificar desperdícios,
        oportunidades de melhoria e estratégias para aumentar a
        lucratividade.
    </p>

    <h3>📊 Principais Indicadores</h3>

    <ul>
        <li>CMV (Custo da Mercadoria Vendida)</li>
        <li>Ticket Médio</li>
        <li>Margem de Lucro</li>
        <li>Ponto de Equilíbrio</li>
        <li>Fluxo de Caixa</li>
        <li>Faturamento Mensal</li>
    </ul>

    <h3>📌 O que é CMV?</h3>

    <p>
        O CMV representa quanto do faturamento está sendo consumido pelos
        ingredientes utilizados na produção.
    </p>

    <p>
        Fórmula:
    </p>

    <ul>
        <li>CMV = (Estoque Inicial + Compras - Estoque Final) ÷ Vendas × 100</li>
    </ul>

    <h3>📌 Ticket Médio</h3>

    <p>
        O ticket médio mostra quanto cada cliente gasta em média.
    </p>

    <ul>
        <li>Ticket Médio = Faturamento ÷ Número de Clientes</li>
    </ul>

    <h3>📌 Ponto de Equilíbrio</h3>

    <p>
        É o valor mínimo de vendas necessário para cobrir todos os custos
        da operação.
    </p>

    <h3>⚠️ Sinais de Problemas Financeiros</h3>

    <ul>
        <li>Estoque excessivo.</li>
        <li>Baixa margem de lucro.</li>
        <li>Desperdício frequente.</li>
        <li>Falta de capital de giro.</li>
        <li>Atraso no pagamento de fornecedores.</li>
    </ul>

    <h3>✅ Boas Práticas</h3>

    <ul>
        <li>Atualizar fluxo de caixa diariamente.</li>
        <li>Controlar desperdícios.</li>
        <li>Padronizar receitas.</li>
        <li>Negociar com fornecedores.</li>
        <li>Analisar indicadores mensalmente.</li>
    </ul>

    <h3>🎥 Vídeo Complementar</h3>

    <div class="video-container">
        <iframe
            src="https://www.youtube.com/embed/fDMXyulm_ZI"
            title="Gestão Financeira para Restaurantes"
            allowfullscreen>
        </iframe>
    </div>

</div>`,

        equipe: `
<div class="card">
    <h1>Gestão de Equipe e Treinamento</h1>

    <p>
        Equipes bem treinadas produzem mais, cometem menos erros e
        oferecem melhor atendimento. O treinamento contínuo é essencial
        para manter padrões de qualidade.
    </p>

    <h3>Boas Práticas</h3>
    <ul>
        <li>Definição clara de funções</li>
        <li>Treinamentos periódicos</li>
        <li>Comunicação eficiente</li>
        <li>Avaliação de desempenho</li>
        <li>Cultura organizacional forte</li>
    </ul>
</div>`,

        equipe: `
<div class="card">

    <h1>👥 Gestão de Equipe e Treinamento</h1>

    <p>
        Uma equipe bem treinada é um dos maiores ativos de qualquer negócio
        gastronômico. Mesmo com equipamentos modernos e ingredientes de
        qualidade, a falta de preparo dos colaboradores pode comprometer
        a experiência do cliente e gerar prejuízos.
    </p>

    <p>
        A gestão de pessoas envolve liderança, treinamento, comunicação,
        acompanhamento de resultados e desenvolvimento profissional.
    </p>

    <h3>🎯 Objetivos da Gestão de Equipe</h3>

    <ul>
        <li>Aumentar a produtividade.</li>
        <li>Reduzir erros operacionais.</li>
        <li>Melhorar o atendimento.</li>
        <li>Diminuir a rotatividade.</li>
        <li>Fortalecer a cultura organizacional.</li>
    </ul>

    <h3>📋 Estrutura Básica de uma Equipe</h3>

    <ul>
        <li>Gerente ou Supervisor.</li>
        <li>Cozinheiro Chefe.</li>
        <li>Auxiliares de Cozinha.</li>
        <li>Atendentes.</li>
        <li>Caixa.</li>
        <li>Equipe de Limpeza.</li>
    </ul>

    <h3>✅ Boas Práticas</h3>

    <ul>
        <li>Definição clara de funções.</li>
        <li>Treinamentos periódicos.</li>
        <li>Comunicação eficiente.</li>
        <li>Avaliação de desempenho.</li>
        <li>Reconhecimento de resultados.</li>
        <li>Feedback constante.</li>
    </ul>

    <h3>⚠️ Problemas Comuns</h3>

    <ul>
        <li>Falta de treinamento.</li>
        <li>Alta rotatividade.</li>
        <li>Conflitos internos.</li>
        <li>Desorganização operacional.</li>
        <li>Comunicação falha.</li>
    </ul>

    <h3>🎥 Vídeo Complementar</h3>

    <div class="video-container">
        <iframe
            src="https://www.youtube.com/embed/I3KBCOsYmvE"
            title="Gestão de Equipes"
            allowfullscreen>
        </iframe>
    </div>

</div>`,

        anvisa: `
<div class="card">

    <h1>🛡️ Legislação, ANVISA e Regularização</h1>

    <p>
        Todo estabelecimento que produz, manipula, transporta ou comercializa
        alimentos deve atender às exigências da Agência Nacional de Vigilância
        Sanitária (ANVISA) e dos órgãos de fiscalização locais.
    </p>

    <p>
        O cumprimento dessas normas garante segurança alimentar, reduz riscos
        sanitários e evita multas, interdições ou até o fechamento do negócio.
    </p>

    <h3>📜 Principais Normas</h3>

    <ul>
        <li>RDC 216/2004.</li>
        <li>RDC 275/2002.</li>
        <li>Código Sanitário Municipal.</li>
        <li>Normas do Corpo de Bombeiros.</li>
        <li>Legislação Trabalhista.</li>
    </ul>

    <h3>📂 Documentos Necessários</h3>

    <ul>
        <li>Alvará de Funcionamento.</li>
        <li>Licença Sanitária.</li>
        <li>CNPJ.</li>
        <li>Manual de Boas Práticas.</li>
        <li>POP's Atualizados.</li>
        <li>Controle de Treinamentos.</li>
    </ul>

    <h3>⚠️ Irregularidades Mais Comuns</h3>

    <ul>
        <li>Alimentos sem identificação.</li>
        <li>Falta de controle de temperatura.</li>
        <li>Manipuladores sem treinamento.</li>
        <li>Documentação vencida.</li>
        <li>Ambiente inadequadamente higienizado.</li>
    </ul>

    <h3>✅ Benefícios da Regularização</h3>

    <ul>
        <li>Maior confiança dos clientes.</li>
        <li>Redução de riscos sanitários.</li>
        <li>Facilidade para participar de eventos.</li>
        <li>Menor risco de autuações.</li>
        <li>Maior credibilidade no mercado.</li>
    </ul>

    <h3>🎥 Vídeo Complementar</h3>

    <div class="video-container">
        <iframe
            src="https://www.youtube.com/embed/GAf1Mk1iUBU"
            title="Normas da ANVISA para Restaurantes"
            allowfullscreen>
        </iframe>
    </div>

</div>`,

        bpf: `
<div class="card">

    <h1>🧼 Boas Práticas de Fabricação (BPF)</h1>

    <p>
        As Boas Práticas de Fabricação (BPF) são um conjunto de procedimentos
        obrigatórios que garantem a qualidade sanitária dos alimentos durante
        todas as etapas de produção, armazenamento, transporte e comercialização.
    </p>

    <p>
        Essas práticas são exigidas pela legislação sanitária brasileira e
        têm como principal objetivo proteger a saúde dos consumidores,
        reduzindo riscos de contaminações físicas, químicas e biológicas.
    </p>

    <h3>🎯 Objetivos das BPF</h3>

    <ul>
        <li>Garantir alimentos seguros para consumo.</li>
        <li>Reduzir riscos de contaminação.</li>
        <li>Padronizar processos produtivos.</li>
        <li>Atender às exigências da Vigilância Sanitária.</li>
        <li>Melhorar a qualidade dos produtos.</li>
    </ul>

    <h3>🏢 Aspectos Avaliados</h3>

    <ul>
        <li>Estrutura física da cozinha.</li>
        <li>Condições dos equipamentos.</li>
        <li>Controle integrado de pragas.</li>
        <li>Abastecimento de água potável.</li>
        <li>Higiene dos colaboradores.</li>
        <li>Rastreabilidade dos produtos.</li>
    </ul>

    <h3>📋 Exigências Básicas</h3>

    <ul>
        <li>Uniformes limpos e adequados.</li>
        <li>Uso correto de toucas e EPIs.</li>
        <li>Controle de temperatura.</li>
        <li>Armazenamento adequado.</li>
        <li>Registro de higienizações.</li>
        <li>Treinamento periódico da equipe.</li>
    </ul>

    <h3>⚠️ Não Conformidades Mais Comuns</h3>

    <ul>
        <li>Produtos sem identificação.</li>
        <li>Validades vencidas.</li>
        <li>Falta de registros sanitários.</li>
        <li>Equipamentos mal higienizados.</li>
        <li>Manipuladores sem treinamento.</li>
    </ul>

    <h3>✅ Checklist Diário</h3>

    <ul>
        <li>Verificar limpeza da cozinha.</li>
        <li>Conferir temperaturas dos equipamentos.</li>
        <li>Inspecionar validade dos produtos.</li>
        <li>Verificar uso correto dos EPIs.</li>
        <li>Registrar ocorrências operacionais.</li>
    </ul>

    <h3>🎥 Vídeo Complementar</h3>

    <div class="video-container">
        <iframe
            src="https://www.youtube.com/embed/iAGvRI-Kg-0"
            title="Boas Práticas de Fabricação"
            allowfullscreen>
        </iframe>
    </div>

</div>`,

        manipulacao: `
<div class="card">

    <h1>🍽️ Manipulação e Higienização de Alimentos</h1>

    <p>
        A manipulação correta dos alimentos é uma das principais medidas
        para prevenir Doenças Transmitidas por Alimentos (DTAs) e garantir
        a qualidade dos produtos oferecidos aos clientes.
    </p>

    <p>
        Todo colaborador que tenha contato direto ou indireto com alimentos
        deve seguir procedimentos rigorosos de higiene pessoal e operacional.
    </p>

    <h3>🦠 Principais Formas de Contaminação</h3>

    <ul>
        <li>Contaminação biológica (bactérias, vírus e fungos).</li>
        <li>Contaminação química (produtos de limpeza).</li>
        <li>Contaminação física (cabelos, plásticos, metais).</li>
        <li>Contaminação cruzada.</li>
    </ul>

    <h3>🧑‍🍳 Higiene Pessoal do Manipulador</h3>

    <ul>
        <li>Lavar as mãos frequentemente.</li>
        <li>Manter unhas curtas e limpas.</li>
        <li>Utilizar uniforme limpo.</li>
        <li>Usar touca cobrindo todo o cabelo.</li>
        <li>Evitar acessórios como anéis e pulseiras.</li>
    </ul>

    <h3>🧼 Lavagem Correta das Mãos</h3>

    <ul>
        <li>Molhar as mãos com água corrente.</li>
        <li>Aplicar sabonete líquido.</li>
        <li>Esfregar por pelo menos 20 segundos.</li>
        <li>Enxaguar completamente.</li>
        <li>Secar com papel toalha descartável.</li>
    </ul>

    <h3>🌡️ Controle de Temperatura</h3>

    <ul>
        <li>Alimentos refrigerados: até 5°C.</li>
        <li>Alimentos congelados: -18°C ou menos.</li>
        <li>Alimentos quentes: acima de 60°C.</li>
        <li>Monitoramento diário das temperaturas.</li>
    </ul>

    <h3>⚠️ Cuidados com Contaminação Cruzada</h3>

    <ul>
        <li>Separar alimentos crus dos cozidos.</li>
        <li>Utilizar utensílios diferentes.</li>
        <li>Higienizar superfícies após cada uso.</li>
        <li>Armazenar corretamente os ingredientes.</li>
    </ul>

    <h3>📋 Checklist de Manipulação Segura</h3>

    <ul>
        <li>Mãos higienizadas.</li>
        <li>Uniforme completo.</li>
        <li>EPIs em uso.</li>
        <li>Temperaturas registradas.</li>
        <li>Área de trabalho limpa.</li>
        <li>Produtos identificados.</li>
    </ul>

    <h3>🎥 Vídeo Complementar</h3>

    <div class="video-container">
        <iframe
            src="https://www.youtube.com/embed/f6cAk4zMlIg"
            title="Manipulação de Alimentos"
            allowfullscreen>
        </iframe>
    </div>

</div>`,

armazenamento: `
<div class="card">

    <h1>📦 Armazenamento e Conservação de Alimentos</h1>

    <p>
        O armazenamento correto dos alimentos é essencial para preservar a
        qualidade, evitar desperdícios e garantir a segurança alimentar.
        Um controle inadequado pode resultar em perdas financeiras,
        contaminações e problemas com órgãos fiscalizadores.
    </p>

    <p>
        Cada tipo de alimento possui exigências específicas de temperatura,
        umidade e organização. O acompanhamento constante dessas condições
        é fundamental para manter a integridade dos produtos.
    </p>

    <h3>🌡️ Faixas de Temperatura Recomendadas</h3>

    <ul>
        <li>Congelados: -18°C ou menos.</li>
        <li>Refrigerados: entre 0°C e 5°C.</li>
        <li>Hortifrúti: conforme orientação do fornecedor.</li>
        <li>Produtos secos: ambiente limpo, fresco e ventilado.</li>
    </ul>

    <h3>📋 Método PEPS</h3>

    <p>
        O método PEPS (Primeiro que Entra, Primeiro que Sai) garante que os
        produtos mais antigos sejam utilizados antes dos mais recentes,
        reduzindo perdas por vencimento.
    </p>

    <ul>
        <li>Identificar todos os produtos.</li>
        <li>Registrar data de recebimento.</li>
        <li>Organizar por ordem de validade.</li>
        <li>Monitorar diariamente o estoque.</li>
    </ul>

    <h3>⚠️ Erros Comuns</h3>

    <ul>
        <li>Misturar alimentos crus e prontos para consumo.</li>
        <li>Não identificar embalagens abertas.</li>
        <li>Excesso de produtos na câmara fria.</li>
        <li>Falta de controle de temperatura.</li>
        <li>Produtos armazenados diretamente no chão.</li>
    </ul>

    <h3>✅ Checklist Diário</h3>

    <ul>
        <li>Verificar temperaturas.</li>
        <li>Conferir validade dos produtos.</li>
        <li>Inspecionar embalagens.</li>
        <li>Atualizar registros de estoque.</li>
        <li>Manter áreas limpas e organizadas.</li>
    </ul>

    <h3>🎥 Vídeo Complementar</h3>

    <div class="video-container">
        <iframe
            src="https://www.youtube.com/embed/YOUR_VIDEO_ID"
            title="Armazenamento de Alimentos"
            allowfullscreen>
        </iframe>
    </div>

</div>`,

layout: `
<div class="card">

    <h1>🏭 Fluxo Operacional e Layout de Cozinha</h1>

    <p>
        O layout da cozinha influencia diretamente a produtividade,
        segurança e velocidade de atendimento. Uma cozinha mal planejada
        gera deslocamentos desnecessários, aumenta o risco de acidentes
        e reduz a eficiência da equipe.
    </p>

    <p>
        O objetivo do fluxo operacional é criar um caminho lógico para os
        alimentos, desde o recebimento até a entrega ao cliente, evitando
        cruzamentos e contaminações.
    </p>

    <h3>🔄 Fluxo Ideal de Produção</h3>

    <ul>
        <li>Recebimento de mercadorias.</li>
        <li>Armazenamento.</li>
        <li>Pré-preparo.</li>
        <li>Produção.</li>
        <li>Montagem.</li>
        <li>Expedição.</li>
        <li>Entrega ao cliente.</li>
    </ul>

    <h3>🏢 Principais Setores da Cozinha</h3>

    <ul>
        <li>Área de recebimento.</li>
        <li>Estoque seco.</li>
        <li>Câmara fria.</li>
        <li>Pré-preparo.</li>
        <li>Cocção.</li>
        <li>Finalização.</li>
        <li>Expedição.</li>
        <li>Higienização.</li>
    </ul>

    <h3>📐 Benefícios de um Bom Layout</h3>

    <ul>
        <li>Maior produtividade.</li>
        <li>Redução de desperdícios.</li>
        <li>Melhor comunicação da equipe.</li>
        <li>Menor risco de acidentes.</li>
        <li>Maior velocidade no atendimento.</li>
    </ul>

    <h3>⚠️ Problemas de Layout Mal Planejado</h3>

    <ul>
        <li>Cruzamento entre alimentos crus e cozidos.</li>
        <li>Excesso de deslocamentos.</li>
        <li>Filas internas de produção.</li>
        <li>Dificuldade de supervisão.</li>
        <li>Baixa produtividade.</li>
    </ul>

    <h3>💡 Dicas para Pequenas Cozinhas</h3>

    <ul>
        <li>Utilizar bancadas multifuncionais.</li>
        <li>Organizar utensílios por setor.</li>
        <li>Padronizar processos.</li>
        <li>Manter corredores livres.</li>
        <li>Reduzir movimentações desnecessárias.</li>
    </ul>

    <h3>🎥 Vídeo Complementar</h3>

    <div class="video-container">
        <iframe
            src="https://www.youtube.com/embed/YOUR_VIDEO_ID"
            title="Layout de Cozinha Profissional"
            allowfullscreen>
        </iframe>
    </div>

</div>`,

        estoque: `
<div class="card">

    <h1>📊 Gestão de Estoque e Compras</h1>

    <p>
        A gestão de estoque é uma das áreas mais importantes de qualquer
        operação gastronômica. Um controle eficiente reduz desperdícios,
        evita a falta de insumos e melhora a lucratividade do negócio.
    </p>

    <p>
        O estoque representa dinheiro parado. Por isso, manter quantidades
        adequadas e realizar compras planejadas é fundamental para a saúde
        financeira da empresa.
    </p>

    <h3>🎯 Objetivos da Gestão de Estoque</h3>

    <ul>
        <li>Evitar rupturas de produtos.</li>
        <li>Reduzir desperdícios.</li>
        <li>Controlar custos operacionais.</li>
        <li>Melhorar negociações com fornecedores.</li>
        <li>Aumentar previsibilidade das compras.</li>
        <li>Garantir disponibilidade dos insumos.</li>
    </ul>

    <h3>📦 Tipos de Estoque</h3>

    <ul>
        <li>Estoque seco.</li>
        <li>Estoque refrigerado.</li>
        <li>Estoque congelado.</li>
        <li>Embalagens e descartáveis.</li>
        <li>Produtos de limpeza.</li>
    </ul>

    <h3>📋 Boas Práticas</h3>

    <ul>
        <li>Realizar inventários periódicos.</li>
        <li>Utilizar o método PEPS.</li>
        <li>Registrar entradas e saídas.</li>
        <li>Monitorar produtos próximos ao vencimento.</li>
        <li>Controlar temperatura dos armazenamentos.</li>
    </ul>

    <h3>🤝 Gestão de Compras</h3>

    <p>
        O setor de compras deve trabalhar alinhado com o estoque para evitar
        excessos ou faltas de produtos. O ideal é utilizar históricos de
        vendas para prever a demanda futura.
    </p>

    <ul>
        <li>Pesquisar fornecedores regularmente.</li>
        <li>Negociar preços e prazos.</li>
        <li>Manter fornecedores alternativos.</li>
        <li>Acompanhar sazonalidade dos insumos.</li>
        <li>Planejar compras para eventos e datas especiais.</li>
    </ul>

    <h3>⚠️ Erros Mais Comuns</h3>

    <ul>
        <li>Comprar sem planejamento.</li>
        <li>Não realizar inventários.</li>
        <li>Desconsiderar produtos próximos ao vencimento.</li>
        <li>Falta de controle das perdas.</li>
        <li>Dependência de apenas um fornecedor.</li>
    </ul>

    <h3>🎥 Vídeo Complementar</h3>

    <div class="video-container">
        <iframe
            src="https://www.youtube.com/embed/SEU_VIDEO"
            title="Gestão de Estoque para Restaurantes"
            allowfullscreen>
        </iframe>
    </div>

</div>`,

padronizacao: `
<div class="card">

    <h1>📋 Padronização de Processos e Qualidade</h1>

    <p>
        A padronização é responsável por garantir que todos os produtos
        e serviços sejam executados da mesma forma, independentemente de
        quem esteja trabalhando na operação.
    </p>

    <p>
        Quando uma empresa possui processos padronizados, ela reduz erros,
        melhora a qualidade, aumenta a produtividade e proporciona uma
        experiência consistente para o cliente.
    </p>

    <h3>🎯 Benefícios da Padronização</h3>

    <ul>
        <li>Redução de desperdícios.</li>
        <li>Maior controle dos custos.</li>
        <li>Facilidade no treinamento.</li>
        <li>Melhoria da qualidade dos produtos.</li>
        <li>Maior satisfação dos clientes.</li>
        <li>Escalabilidade do negócio.</li>
    </ul>

    <h3>📖 O que Deve Ser Padronizado?</h3>

    <ul>
        <li>Receitas.</li>
        <li>Montagem dos pratos.</li>
        <li>Tempo de preparo.</li>
        <li>Procedimentos de limpeza.</li>
        <li>Atendimento ao cliente.</li>
        <li>Processos de estoque.</li>
    </ul>

    <h3>🍔 Ficha Técnica de Produção</h3>

    <p>
        A ficha técnica é o principal documento de padronização dentro de
        uma operação gastronômica. Ela descreve exatamente como cada produto
        deve ser produzido.
    </p>

    <ul>
        <li>Ingredientes.</li>
        <li>Quantidades.</li>
        <li>Modo de preparo.</li>
        <li>Rendimento.</li>
        <li>Custo da receita.</li>
        <li>Tempo de produção.</li>
    </ul>

    <h3>🏆 Controle de Qualidade</h3>

    <ul>
        <li>Inspeção visual dos produtos.</li>
        <li>Controle de temperatura.</li>
        <li>Avaliação de sabor e textura.</li>
        <li>Monitoramento da satisfação do cliente.</li>
        <li>Auditorias internas periódicas.</li>
    </ul>

    <h3>⚠️ Consequências da Falta de Padronização</h3>

    <ul>
        <li>Produtos inconsistentes.</li>
        <li>Aumento de desperdícios.</li>
        <li>Dificuldade de treinamento.</li>
        <li>Reclamações de clientes.</li>
        <li>Perda de lucratividade.</li>
    </ul>

    <h3>✅ Checklist de Padronização</h3>

    <ul>
        <li>Existem fichas técnicas atualizadas?</li>
        <li>Os colaboradores foram treinados?</li>
        <li>Os processos estão documentados?</li>
        <li>Os padrões são auditados regularmente?</li>
        <li>Os resultados são monitorados?</li>
    </ul>

    <h3>🎥 Vídeo Complementar</h3>

    <div class="video-container">
        <iframe
            src="https://www.youtube.com/embed/SEU_VIDEO"
            title="Padronização em Restaurantes"
            allowfullscreen>
        </iframe>
    </div>

</div>`,

planejamento: `
<div class="card">

    <h1>🎪 Planejamento e Checklist Pré-Evento</h1>

    <p>
        O planejamento é a etapa mais importante para o sucesso de qualquer
        evento gastronômico. Um bom planejamento reduz desperdícios,
        evita faltas de insumos e garante uma operação organizada.
    </p>

    <p>
        Antes de participar de um evento, é necessário analisar público,
        estrutura disponível, previsão de vendas e logística de produção.
    </p>

    <h3>📋 Informações Necessárias</h3>

    <ul>
        <li>Quantidade estimada de participantes.</li>
        <li>Duração do evento.</li>
        <li>Horário de pico esperado.</li>
        <li>Infraestrutura disponível.</li>
        <li>Equipe necessária.</li>
    </ul>

    <h3>✅ Checklist Pré-Evento</h3>

    <ul>
        <li>Definir cardápio.</li>
        <li>Comprar insumos.</li>
        <li>Conferir equipamentos.</li>
        <li>Preparar embalagens.</li>
        <li>Treinar equipe.</li>
        <li>Organizar transporte.</li>
        <li>Testar equipamentos elétricos.</li>
    </ul>

    <h3>⚠️ Erros Comuns</h3>

    <ul>
        <li>Subestimar a demanda.</li>
        <li>Falta de equipe.</li>
        <li>Ausência de plano B.</li>
        <li>Compras em cima da hora.</li>
        <li>Não testar equipamentos.</li>
    </ul>

</div>`,

engenhariaCardapio: `
<div class="card">

    <h1>🍔 Engenharia de Cardápio e Produção Antecipada</h1>

    <p>
        A engenharia de cardápio consiste em analisar quais produtos geram
        maior lucro e possuem maior aceitação do público.
    </p>

    <p>
        Em eventos, um cardápio enxuto e estratégico aumenta a velocidade
        de atendimento e reduz desperdícios.
    </p>

    <h3>📊 Como Avaliar um Produto</h3>

    <ul>
        <li>Popularidade.</li>
        <li>Margem de lucro.</li>
        <li>Tempo de produção.</li>
        <li>Complexidade operacional.</li>
        <li>Consumo de insumos.</li>
    </ul>

    <h3>🏆 Estratégias para Eventos</h3>

    <ul>
        <li>Reduzir quantidade de itens.</li>
        <li>Priorizar produtos campeões de venda.</li>
        <li>Preparar ingredientes antecipadamente.</li>
        <li>Padronizar montagem.</li>
        <li>Criar combos promocionais.</li>
    </ul>

    <h3>⚡ Produção Antecipada</h3>

    <ul>
        <li>Separação de ingredientes.</li>
        <li>Porcionamento.</li>
        <li>Etiquetagem.</li>
        <li>Controle de validade.</li>
        <li>Organização por setor.</li>
    </ul>

</div>`,

operacaoPico: `
<div class="card">

    <h1>🔥 Operação em Pico: Equipe e Fluxo</h1>

    <p>
        Horários de pico exigem organização máxima. A velocidade de
        atendimento depende diretamente da divisão correta das funções
        e do fluxo operacional.
    </p>

    <h3>👨‍🍳 Divisão Recomendada da Equipe</h3>

    <ul>
        <li>Chapeiro.</li>
        <li>Montador.</li>
        <li>Expedição.</li>
        <li>Caixa.</li>
        <li>Reposição de insumos.</li>
    </ul>

    <h3>🔄 Fluxo de Produção</h3>

    <ul>
        <li>Recebimento do pedido.</li>
        <li>Produção.</li>
        <li>Montagem.</li>
        <li>Conferência.</li>
        <li>Entrega.</li>
    </ul>

    <h3>⚡ Dicas para Alta Demanda</h3>

    <ul>
        <li>Manter insumos abastecidos.</li>
        <li>Evitar deslocamentos desnecessários.</li>
        <li>Padronizar comunicação.</li>
        <li>Monitorar tempo de atendimento.</li>
        <li>Utilizar checklists operacionais.</li>
    </ul>

    <h3>⚠️ Gargalos Frequentes</h3>

    <ul>
        <li>Falta de organização.</li>
        <li>Acúmulo de pedidos.</li>
        <li>Reposição lenta.</li>
        <li>Comunicação falha.</li>
        <li>Equipe insuficiente.</li>
    </ul>

</div>`,

segurancaCampo: `
<div class="card">

    <h1>🛡️ Segurança e Qualidade em Campo</h1>

    <p>
        Eventos externos apresentam desafios adicionais relacionados ao
        transporte, armazenamento e manipulação dos alimentos.
    </p>

    <p>
        O objetivo é garantir que os produtos mantenham sua qualidade e
        segurança mesmo fora da estrutura tradicional da cozinha.
    </p>

    <h3>🚚 Cuidados no Transporte</h3>

    <ul>
        <li>Utilizar caixas térmicas.</li>
        <li>Controlar temperaturas.</li>
        <li>Evitar exposição ao sol.</li>
        <li>Proteger contra contaminações.</li>
    </ul>

    <h3>🌡️ Controle de Temperatura</h3>

    <ul>
        <li>Congelados: -18°C.</li>
        <li>Refrigerados: até 5°C.</li>
        <li>Alimentos quentes: acima de 60°C.</li>
    </ul>

    <h3>🧼 Higiene no Evento</h3>

    <ul>
        <li>Disponibilizar álcool em gel.</li>
        <li>Manter área limpa.</li>
        <li>Controlar descarte de resíduos.</li>
        <li>Utilizar EPIs adequados.</li>
    </ul>

    <h3>⚠️ Principais Riscos</h3>

    <ul>
        <li>Quebra da cadeia de frio.</li>
        <li>Contaminação cruzada.</li>
        <li>Falta de água potável.</li>
        <li>Armazenamento inadequado.</li>
    </ul>

</div>`,

gestaoCrises: `
<div class="card">

    <h1>🚨 Gestão de Crises e Pós-Evento</h1>

    <p>
        Toda operação gastronômica deve estar preparada para lidar com
        situações inesperadas. O planejamento de contingência reduz danos
        financeiros e protege a reputação do negócio.
    </p>

    <h3>⚠️ Crises Mais Comuns</h3>

    <ul>
        <li>Falta de energia.</li>
        <li>Equipamentos quebrados.</li>
        <li>Falta de insumos.</li>
        <li>Chuvas e mudanças climáticas.</li>
        <li>Ausência de colaboradores.</li>
    </ul>

    <h3>📋 Plano de Contingência</h3>

    <ul>
        <li>Equipamentos reserva.</li>
        <li>Fornecedores alternativos.</li>
        <li>Estoque de segurança.</li>
        <li>Equipe de apoio.</li>
        <li>Protocolos de emergência.</li>
    </ul>

    <h3>📊 Avaliação Pós-Evento</h3>

    <ul>
        <li>Faturamento total.</li>
        <li>Quantidade vendida.</li>
        <li>CMV do evento.</li>
        <li>Desperdícios gerados.</li>
        <li>Feedback dos clientes.</li>
        <li>Desempenho da equipe.</li>
    </ul>

    <h3>🎯 Objetivo da Análise Final</h3>

    <p>
        Identificar pontos fortes e oportunidades de melhoria para tornar
        cada evento mais eficiente, lucrativo e organizado.
    </p>

</div>`,

    };

    conteudo.innerHTML = dados[modulo];
}

console.log("JS carregado");

const menuToggle = document.getElementById("menuToggle");
const sidebar = document.querySelector(".sidebar");

console.log(menuToggle);
console.log(sidebar);

menuToggle.addEventListener("click", () => {
    console.log("CLICOU");
    sidebar.classList.toggle("active");
});