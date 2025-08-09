import { Injectable } from '@nestjs/common';
import { readFile, writeFile } from 'fs/promises';

@Injectable()
export class MessagesRepository {
  async findOne(id: string) {
    // Ouvre et lit le fichier 'messages.json'.
    const contents = await readFile('messages.json', 'utf8');
    const messages = JSON.parse(contents); // Renvoie un objet  { 12: { id: 12, content: "string" }}

    return messages[id];
  }

  async findAll() {
    // Ouvre et lit le fichier 'messages.json'.
    const contents = await readFile('messages.json', 'utf8');
    const messages = JSON.parse(contents); // Renvoie un objet { 12: { id: 12, content: "string" }}

    return messages;
  }

  async create(content: string) {
    // Ouvre et lit le fichier 'messages.json'.
    const contents = await readFile('messages.json', 'utf8');
    const messages = JSON.parse(contents); // Renvoie un objet { 12: { id: 12, content: "string" }}

    const id = Math.floor(Math.random() * 999)

    messages[id] = { id, content };

    await writeFile('messages.json', JSON.stringify(messages));
  }
}