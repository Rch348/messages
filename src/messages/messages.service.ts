import { Injectable } from '@nestjs/common';
import {MessagesRepository } from './messages.repository';

// Marque cette classe comme un injecteur de dépendances pour que le DI Container l'ajoute.
@Injectable()
export class MessagesService {
  // Syntaxe concise :
  constructor(public messagesRepo: MessagesRepository) {}

  // Ancienne syntaxe (tout ce qui suit jusqu'au constructeur) :
  // messagesRepo: MessagesRepository;

  // Instanciation de la classe MessagesRepository car nécessité dans cette classe, sinon le service ne fonctionnerait pas correctement.
  // constructor(messagesRepo: MessagesRepository) {
    // Normallement en JS, le service crée ici ses propres dépendances : cette instance de MessagesRepository est l'une de ces dépendances.  
    // this.messagesRepo = new MessagesRepository(); //!\\ NE JAMAIS LE FAIRE DANS LES APPS NESTJS /!\ => INJECTIONS DE DEPENDANCES.
    // this.messagesRepo = messagesRepo;
  // }

  findOne(id: string) {
    return this.messagesRepo.findOne(id);
  }

  findAll() {
    return this.messagesRepo.findAll();
  }

  create(content: string) {
    return this.messagesRepo.create(content);
  }
}