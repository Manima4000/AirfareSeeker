# Sistema de Pesquisa de Passagens Aéreas

Sistema automatizado que pesquisa passagens aéreas no Seats.aero e envia notificações via WhatsApp com os melhores preços encontrados.

## Funcionalidades

- 🔍 Pesquisa automática de passagens no Seats.aero
- 💾 Armazenamento de clientes no PostgreSQL
- 📱 Notificações automáticas via WhatsApp
- ⏰ Agendamento de pesquisas (a cada 6 horas)
- 🎯 Encontra sempre o menor preço disponível
- 🛠️ API REST para gerenciar clientes

## Requisitos

- Node.js 16+
- PostgreSQL
- WhatsApp (para autenticação)

## Instalação

1. Clone o repositório:
```bash
git clone <repository-url>
cd flight-search-system
```

2. Instale as dependências:
```bash
npm install
```

3. Configure o arquivo `.env`:
```env
DATABASE_URL=postgresql://username:password@localhost:5432/flight_search
PORT=3000
WHATSAPP_SESSION_PATH=./whatsapp-session
```

4. Configure o banco de dados:
```bash
npm run setup-db
```

5. Inicie o servidor:
```bash
npm start
# ou para desenvolvimento
npm run dev
```

## Uso

### Adicionar Cliente via API

```bash
curl -X POST http://localhost:3000/clients \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "João Silva",
    "data": "2025-12-15",
    "origem": "São Paulo",
    "destino": "Rio de Janeiro",
    "telefone": "11999999999"
  }'
```

### Listar Clientes

```bash
curl http://localhost:3000/clients
```

### Executar Pesquisa Manual

```bash
curl -X POST http://localhost:3000/search-flights
```

## Configuração do WhatsApp

1. Execute o sistema
2. Escaneie o QR Code com seu WhatsApp
3. O sistema será autenticado automaticamente

## Estrutura do Projeto

```
flight-search-system/
├── services/
│   ├── DatabaseService.js    # Gerencia banco de dados
│   ├── FlightSearchService.js # Pesquisa passagens
│   └── WhatsAppService.js     # Envia mensagens
├── scripts/
│   └── setupDatabase.js      # Configuração inicial
├── server.js                 # Servidor principal
├── package.json
└── .env
```

## Agendamento Automático

O sistema executa pesquisas automáticas a cada 6 horas usando cron jobs. Para alterar a frequência, modifique a expressão cron em `server.js`.

## Personalização

### Formato da Mensagem WhatsApp

Edite a função `formatFlightMessage()` em `server.js` para personalizar as mensagens.

### Códigos de Aeroportos

Adicione novos códigos no método `getAirportCode()` em `FlightSearchService.js`.

## Troubleshooting

### WhatsApp não conecta
- Verifique se não há outra sessão ativa
- Delete a pasta `whatsapp-session` e reconecte

### Erro de conexão com banco
- Verifique se o PostgreSQL está rodando
- Confirme as credenciais no `.env`

### Nenhuma passagem encontrada
- Verifique se os seletores CSS estão atualizados
- O Seats.aero pode ter mudado sua estrutura

## Contribuição

1. Faça um fork do projeto
2. Crie uma branch para sua feature
3. Commit suas mudanças
4. Push para a branch
5. Abra um Pull Request

## Licença

MIT License