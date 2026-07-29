# 🛡️ CargoGuard AI — Conferência Inteligente de Manifestos de Carga

**Kodie Academy × Wilson Sons** | Hackathon Power Developers | Julho de 2026

🔗 **Aplicação:** https://cargo-guard-wilson.vercel.app/
🔗 **Repositório:** https://github.com/F5eli8pe8/CargoGuard-Wilson

---

## 📋 Sobre o projeto

O CargoGuard AI automatiza a conferência de Manifestos de Carga (Bill of Lading) da Wilson Sons, um processo que hoje é feito manualmente — alguém precisa ler o documento e cruzar cada item com o sistema interno, um trabalho repetitivo e sujeito a erro humano.

A aplicação usa Inteligência Artificial para ler o manifesto (PDF), extrair os itens de carga declarados, comparar automaticamente com a base de referência do sistema interno, e sinalizar com clareza divergências, itens faltantes ou não cadastrados — tudo em uma interface visual, pensada para um usuário operacional não técnico.

## 🎯 Problema que resolve

- **Antes:** conferência manual, lenta e sujeita a erro humano.
- **Depois:** upload do manifesto → leitura e extração automática via IA → comparação com a base de referência → relatório visual em segundos.

## ⚙️ Funcionalidades

- Upload de manifesto de carga (PDF) com identificação do número do BL
- Extração automática dos itens de carga via IA (descrição, quantidade, unidade, peso bruto, contêiner)
- Comparação item a item com a base de referência (planilha do "sistema interno")
- Classificação automática de cada item em:
  - ✅ **OK** — manifesto e base batem
  - ⚠️ **DIVERGÊNCIA** — diferença de quantidade, peso ou contêiner
  - ❓ **NÃO CADASTRADO** — item existe no manifesto, mas não na base
- Dashboard com resumo (total de itens, OK, divergências, não cadastrados)
- Tabela de conferência com destaque visual específico para os campos divergentes
- Painel de detalhamento por item, com valor do manifesto vs. valor esperado na base

## 🏗️ Arquitetura:
Interface Web (Google AI Studio, deploy no Vercel)
│
│ POST multipart/form-data (manifesto + bl)
▼
Webhook (Make.com)
│
▼
Upload do arquivo → Google Gemini AI
│
▼
Extração estruturada dos itens do manifesto (Google Gemini AI)
│
▼
Iterator (percorre cada item extraído)
│
▼
Busca do item correspondente na Base de Referência (Google Sheets)
│
▼
Comparação item a item (Google Gemini AI) → classificação OK / DIVERGÊNCIA / NÃO CADASTRADO
│
▼
Agregação de todos os itens processados em um relatório único
│
▼
Resposta JSON estruturada → Webhook Response
│
▼
Interface exibe o resultado (dashboard + tabela + detalhamento)

## 🧰 Tecnologias utilizadas

| Camada | Tecnologia |
|---|---|
| Interface | Google AI Studio (deploy via Vercel) |
| Automação / orquestração | Make.com |
| Extração e comparação de dados | Google Gemini AI |
| Base de referência | Google Sheets |
| Comunicação | Webhook (multipart/form-data) |

## 📦 Formato de dados

**Entrada** (enviada pela interface ao webhook):
- `manifesto`: arquivo PDF do manifesto de carga
- `bl`: número do BL (ex: `BL-2026-001`)

**Saída** (resposta do webhook):
```json
{
  "bl": "BL-2026-001",
  "itens": [
    {
      "item_nr": 1,
      "descricao": "Amortecedores dianteiros (kit)",
      "quantidade_manifesto": 200,
      "quantidade_base": 200,
      "peso_manifesto": 3200,
      "peso_base": 3200,
      "conteiner_manifesto": "WSCU1004521",
      "conteiner_base": "WSCU1004521",
      "status": "OK"
    }
  ]
}
```

## 🚧 Escopo e limitações (conscientes)

Seguindo a delimitação do desafio, esta versão:
- Trabalha com uma amostra reduzida de manifestos e uma base de referência simplificada, representando o sistema interno da Wilson Sons
- Não se integra aos sistemas reais da Wilson Sons (ex: Tecsys)
- Não realiza validação legal ou aduaneira do documento

**Próximo passo identificado:** tratamento do cenário de **item faltante** (item existente na base, mas ausente no manifesto) — a lógica foi prototipada durante o desenvolvimento, mas foi conscientemente pausada por questões de estabilidade e custo de processamento dentro do prazo do hackathon, priorizando a entrega de um fluxo principal robusto e validado.

## 👥 Equipe

| Integrante | Responsabilidade |
|---|---|
| **Valdenilson Felipe Souza Silva** | Arquitetura e desenvolvimento do fluxo de automação (Make.com), integração com IA (Google Gemini) e testes de ponta a ponta |
| **Fernanda Carneiro de Laia** | Arquitetura e desenvolvimento de prompt de interface (Google Ai Studio), Desenvolvimento de Slide |
| **Pedro Henrique Cadelucci Couto** | Auxiliar desenvolvendo prompts e procurando corrigir problemas |
| **Greice Lima Rocha** | Auxiliar no desenvolvimento dos prompts, Slides e fluxo |
| **Vinicio Dos Santos** | Auxiliar no desenvolvimento do fluxo e dos Slides |

---

*Documento e aplicação fictícios, desenvolvidos exclusivamente para fins de treinamento no Hackathon Power Developers — Kodie Academy × Wilson Sons.*
