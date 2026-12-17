import { envs } from '../../../../config/envs.js';
export class DiscordService {

  private readonly discordWebhookUrl = envs.DISCORD_WEBHOOK_URL;

  constructor() {}

  
  public async notify(message: string) {

    const body = {
      content: message,
      embeds: [
        {
          image: { url: 'https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3dHhxOGtrMGlnZndhNHM5YTZzajJiaWUzNjN3Z3Y5dzVlcGhsOWx4cyZlcD12MV9naWZzX3NlYXJjaCZjdD1n/yrYsj2MPXTNO9hMy7B/giphy.gif' }
        }
      ]
    };

    const response = await fetch(this.discordWebhookUrl, {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify(body)
    });

    if (!response.ok) {
      console.log(`Error sending message to discord`);
      return false;
    }

    return true;
  }
}