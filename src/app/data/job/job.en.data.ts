import { JobItem } from "../../types/JobItem";

export const JOB: JobItem[] = [
    {
        company: 'Educandus (SCA Sistema de Informática Ltda)',
        location: 'Recife, PE - Brazil',
        roles: [{
            title: 'Desenvolvedor Estagiário',
            type: 'Estágio - Presencial',
            startDate: '03/2017',
            endDate: '02/2018',
            descriptionHTML: [
                "Sistemas web e APIs em PHP com Laravel e CodeIgniter.",
                "Aplicativo Android com Angular e Ionic integrados ao Apache Cordova."
            ],
        }]
    },
    {
        company: 'Educandus (Inovare Educacional Ltda)',
        location: 'Recife, PE - Brazil',
        roles: [{
            title: 'Desenvolvedor Júnior',
            type: 'CLT - Presencial',
            startDate: '03/2018',
            endDate: '01/2019',
            descriptionHTML: [
                "Aplicativo infantil de leitura e criação de texto em PHP, CodeIgniter e JavaScript (Vanilla e jQuery).",
                "Helpdesk interno com API REST em Laravel e interface em Angular 8."
            ],
        }],
    },
    {
        company: 'MV (MV Informática do Nordeste Ltda)',
        location: 'Recife, PE - Brazil',
        roles: [
            {
                title: 'Desenvolvedor III',
                type: 'CLT - Presencial',
                startDate: '01/2019',
                endDate: '07/2021',
                descriptionHTML: [
                    "<b>Modernização web:</b> reengenharia dos sistemas Go Strategy e Go Analytics, trocando o legado em Adobe Flash por uma SPA em HTML5 e Angular 2+, com componentes reutilizáveis em DevExtreme e Google Material UI, foco em performance e grandes volumes de dados.",
                    "<b>Back-end e banco:</b> APIs e regras de negócio em C#, .NET Framework e .NET Core; Oracle e lógica complexa em PL/SQL.",
                    "<b>Mobile:</b> manutenção do ecossistema Android e iOS com Ionic, consistente com a versão web. Clean Code e conceitos de nuvem AWS."
                ],
            },
            {
                title: 'Desenvolvedor IV',
                type: 'CLT - Remoto',
                startDate: '08/2021',
                endDate: '11/2021',
                descriptionHTML: [
                    ""
                ],
            },
            {
                title: 'Desenvolvedor V',
                type: 'CLT - Remoto',
                startDate: '12/2021',
                endDate: '10/2023',
                descriptionHTML: [
                    ""
                ],
            }
        ]
    },
    {
        company: 'Microuniverso (Enterprise Sistemas de Gestão Empresarial Ltda)',
        location: 'Nova Lima, MG - Brazil',
        
        roles: [{
            title: 'Desenvolvedor Pleno',
            type: 'PJ - Remoto',
            startDate: '07/2024',
            endDate: '02/2026',
            descriptionHTML: [
                "<b>Componentização front-end:</b> biblioteca de componentes em React.js e Storybook, padronizando o visual e acelerando o desenvolvimento.",
                "<b>Relatórios:</b> ferramenta em .NET, C# e JasperReports, com estrutura XML, para extração de métricas de negócio.",
                "<b>Integração financeira:</b> ERP integrado à API do Itaú para liquidação de pagamentos via PIX, otimizando a conciliação bancária e eliminando processos manuais.",
                "<b>Dados:</b> modelagem, queries e procedures em SQL Server para o ERP e o módulo de relatórios."
            ],
        }],
    },

];
