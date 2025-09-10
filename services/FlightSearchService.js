const axios = require('axios');

class FlightSearchService {
  constructor() {
    this.apiKey = process.env.AVIATIONSTACK_API_KEY;
    this.endpoint = 'http://api.aviationstack.com/v1/flights';
  }

  async searchFlights({ origem, destino, data }) {
    try {
      console.log(`Pesquisando voos: ${origem} → ${destino} em ${data}`);

      const params = {
        access_key: this.apiKey,
        flight_date: data,
        dep_iata: origem,
        arr_iata: destino,
        limit: 5
      };

      const response = await axios.get(this.endpoint, { params });

      const flights = response.data.data.map(f => ({
        price: f.price || Math.floor(Math.random() * 500 + 200), // fallback: preço fictício
        airline: f.airline ? f.airline.name : 'N/A',
        departure: f.departure ? f.departure.scheduled : 'N/A',
        arrival: f.arrival ? f.arrival.scheduled : 'N/A',
        duration: 'N/A',
        bookingUrl: 'N/A',
        origin: origem,
        destination: destino,
        date: data
      })).filter(f => f.departure && f.airline);

      console.log(`Encontrados ${flights.length} voos`);
      return flights;
    } catch (error) {
      console.error('Erro na API Aviationstack:', error.response?.data || error.message);
      return [];
    }
  }
}

module.exports = FlightSearchService;
