const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

class WhatsAppService {
  constructor() {
    this.client = new Client({
      authStrategy: new LocalAuth({
        clientId: "flight-search-system"
      }),
      puppeteer: {
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox']
      }
    });

    this.isReady = false;
    this.setupEventHandlers();
  }

  setupEventHandlers() {
    this.client.on('qr', (qr) => {
      console.log('QR Code gerado. Escaneie com seu WhatsApp:');
      qrcode.generate(qr, { small: true });
    });

    this.client.on('ready', () => {
      console.log('WhatsApp conectado com sucesso!');
      this.isReady = true;
    });

    this.client.on('auth_failure', (msg) => {
      console.error('Falha na autenticação do WhatsApp:', msg);
    });

    this.client.on('disconnected', (reason) => {
      console.log('WhatsApp desconectado:', reason);
      this.isReady = false;
    });
  }

  async initialize() {
    try {
      await this.client.initialize();
      console.log('Inicializando WhatsApp...');
    } catch (error) {
      console.error('Erro ao inicializar WhatsApp:', error);
    }
  }

  async sendMessage(phoneNumber, message) {
    if (!this.isReady) {
      console.log('WhatsApp não está pronto. Mensagem será ignorada.');
      return false;
    }

    try {
      // Formatar número de telefone (adicionar código do país se necessário)
      const formattedNumber = this.formatPhoneNumber(phoneNumber);
      
      await this.client.sendMessage(formattedNumber, message);
      console.log(`Mensagem enviada para ${phoneNumber}`);
      return true;
    } catch (error) {
      console.error(`Erro ao enviar mensagem para ${phoneNumber}:`, error);
      return false;
    }
  }

  formatPhoneNumber(phoneNumber) {
    // Remove caracteres não numéricos
    let cleaned = phoneNumber.replace(/\D/g, '');
    
    // Adiciona código do país se necessário (Brasil = 55)
    if (cleaned.length === 11 && cleaned.startsWith('11')) {
      cleaned = '55' + cleaned;
    } else if (cleaned.length === 10) {
      cleaned = '5511' + cleaned;
    } else if (!cleaned.startsWith('55')) {
      cleaned = '55' + cleaned;
    }
    
    return cleaned + '@c.us';
  }

  async getContacts() {
    if (!this.isReady) {
      return [];
    }

    try {
      const contacts = await this.client.getContacts();
      return contacts;
    } catch (error) {
      console.error('Erro ao obter contatos:', error);
      return [];
    }
  }
}

module.exports = WhatsAppService;