// server.js
require('dotenv').config();
const express = require('express');
const DatabaseService = require('./services/DatabaseService');
const FlightSearchService = require('./services/FlightSearchService');
const WhatsAppService = require('./services/WhatsAppService');

const app = express();
const port = process.env.PORT || 3000;

const dbService = new DatabaseService();
const flightSearchService = new FlightSearchService();
const whatsappService = new WhatsAppService();

// Função principal de busca
async function processFlightSearches() {
  try {
    console.log("🔎 Iniciando busca de passagens...");
    const clients = await dbService.getClients();
    console.log(`👥 Clientes encontrados: ${clients.length}`);

    for (const client of clients) {
      console.log(`✈️ Buscando voos para ${client.nome} (${client.origem} → ${client.destino})...`);

      const flights = await flightSearchService.searchFlights({
        origem: client.origem,
        destino: client.destino,
        data: client.data
      });

      if (flights.length === 0) {
        console.log(`⚠️ Nenhum voo encontrado para ${client.nome}`);
        continue;
      }

      // Encontrar o voo mais barato
      const cheapestFlight = flights.reduce((prev, current) =>
        (prev.price < current.price) ? prev : current
      );

      // Atualizar menor preço histórico
      if (!client.lowest_price || cheapestFlight.price < client.lowest_price) {
        await dbService.updateLowestPrice(client.id, cheapestFlight.price);
        console.log(`💾 Novo menor preço salvo para ${client.nome}: R$ ${cheapestFlight.price}`);
      }

      // Montar mensagem
      const message = formatFlightMessage(client, cheapestFlight);

      // Enviar no WhatsApp
      try {
        await whatsappService.sendMessage(client.telefone, message);
        console.log(`✅ Mensagem enviada para ${client.nome}`);
      } catch (err) {
        console.error(`❌ Erro ao enviar mensagem para ${client.nome}:`, err.message);
      }
    }
  } catch (error) {
    console.error("❌ Erro no processFlightSearches:", error);
  }
}

// Formatar mensagem do WhatsApp
function formatFlightMessage(client, flight) {
  return `🛫 *Passagem Encontrada!*

👋 Olá ${client.nome}!

✈️ *Rota:* ${client.origem} → ${client.destino}
📅 *Data:* ${client.data}
💰 *Preço Atual:* R$ ${flight.price}
📉 *Menor Preço Encontrado:* R$ ${client.lowest_price || flight.price}
🏢 *Companhia:* ${flight.airline}
🕐 *Horário:* ${flight.departure} - ${flight.arrival}
⏱️ *Duração:* ${flight.duration}

🔗 *Link:* ${flight.bookingUrl}

_Sistema de Monitoramento de Passagens_`;
}

// Inicialização do servidor
app.listen(port, async () => {
  await dbService.initialize();
  console.log(`🚀 Servidor rodando na porta ${port}`);
  console.log("📂 Banco de dados pronto!");
  await whatsappService.initialize();
  console.log("💬 WhatsApp conectado com sucesso!");
  
  // Inicia a busca automaticamente
  await processFlightSearches();
});

