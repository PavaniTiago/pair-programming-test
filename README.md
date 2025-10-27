# Sistema de Análise de Leituras com IA

Um MVP completo para análise de leituras de alunos usando OpenAI e armazenamento local.

## 🚀 Funcionalidades

- **API de Ingestão de Leituras** - Endpoint `POST /readings` para receber leituras dos alunos
- **Análise com IA** - Gera automaticamente:
  - `fluency_score`: Nota de fluência (0 a 1)
  - `complexity_fit`: "abaixo", "adequado" ou "acima" do esperado
  - `feedback`: Comentário curto e útil ao professor
- **Armazenamento Local** - Persiste leituras e análises em arquivo JSON local
- **API de Consulta** - Endpoint `GET /readings` com filtros por aluno/livro
- **Interface Web** - UI moderna para visualizar leituras e feedbacks

## 📋 Pré-requisitos

- Node.js 18+
- Conta OpenAI com API Key

## 🔧 Instalação

1. Clone o repositório
```bash
git clone <seu-repo>
cd pair-programming-test
```

2. Instale as dependências
```bash
npm install
```

3. Configure as variáveis de ambiente

Crie um arquivo `.env`:
```env
OPENAI_KEY="sua-openai-api-key-aqui"
```

4. Inicie o servidor de desenvolvimento
```bash
npm run dev
```

Acesse `http://localhost:3000`

## 📝 Uso da API

### Criar uma leitura

```bash
curl -X POST http://localhost:3000/api/readings \
  -H "Content-Type: application/json" \
  -d '{
    "student_id": "abc123",
    "book_id": "xyz789",
    "timestamp": "2025-10-21T10:23:00Z",
    "text": "era uma vez uma menina chamada ana...",
    "metadata": { "classroom": "5A" }
  }'
```

### Listar leituras

```bash
# Todas as leituras
curl http://localhost:3000/api/readings

# Filtrar por aluno
curl http://localhost:3000/api/readings?student_id=abc123

# Filtrar por livro
curl http://localhost:3000/api/readings?book_id=xyz789
```

## 🏗️ Estrutura do Projeto

```
pair-programming-test/
├── app/
│   ├── api/
│   │   └── readings/
│   │       └── route.ts      # Endpoints da API
│   └── page.tsx              # Interface web
├── lib/
│   ├── storage.ts            # Armazenamento local
│   ├── openai.ts             # Cliente OpenAI
│   └── ai-analysis.ts        # Lógica de análise com IA
├── data/
│   └── readings.json         # Dados locais (gerado automaticamente)
└── .env                      # Variáveis de ambiente
```

## 🔑 Variáveis de Ambiente

| Variável | Descrição |
|----------|-----------|
| `OPENAI_KEY` | Chave de API da OpenAI |

## 🛠️ Tecnologias

- **Next.js 16** - Framework React
- **OpenAI API** - Análise com GPT-4o-mini
- **TypeScript** - Type safety
- **Tailwind CSS** - Estilização

## 📊 Exemplo de Resposta

```json
{
  "id": "reading_1737480000000_abc123",
  "student_id": "abc123",
  "book_id": "xyz789",
  "timestamp": "2025-10-21T10:23:00.000Z",
  "text": "era uma vez uma menina chamada ana...",
  "fluency_score": 0.82,
  "complexity_fit": "adequado",
  "feedback": "Leitura fluente e consistente, com vocabulário adequado. Pequenas pausas em trechos mais complexos.",
  "metadata": { "classroom": "5A" },
  "created_at": "2025-10-21T10:23:05.000Z",
  "updated_at": "2025-10-21T10:23:05.000Z"
}
```

## 📝 Notas

Os dados são armazenados localmente no arquivo `data/readings.json`. Este arquivo é criado automaticamente quando a primeira leitura é salva.

## 📝 Licença

MIT
