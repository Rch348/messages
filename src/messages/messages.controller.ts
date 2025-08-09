import { Controller, Get, Post, Body, Param, NotFoundException } from '@nestjs/common';
import { CreateMessageDto } from './dtos/create-message.dto';
import { MessagesService } from './messages.service';

// Décorateur de classe.
@Controller('messages')
export class MessagesController {
  // Syntaxe concise :
  constructor(public messagesService: MessagesService) {}
  
  // Ancienne syntaxe :
  // messagesService: MessagesService;

  // constructor() {
    // NE JAMAIS LE FAIRE DANS LES APPS NESTJS.
    // this.messagesService = new MessagesService();
  // }

// GESTIONNAIRES DE ROUTES :
  // Décorateur de méthode.
  @Get()
  listMessages() {
    return this.messagesService.findAll();
  }

  @Post()
  // @Body : décorateur d'argument.
  createMessage(@Body() body: CreateMessageDto) { // 4. Appliquer cette classe au gestionnaire de requête (VALIDATION AUTOMATIQUE) > remplacement du type du body(any) par CreateMessageDto.
    return this.messagesService.create(body.content);
  }

  @Get('/:id')
  async getMessage(@Param('id') id: string) {
    const message = await this.messagesService.findOne(id);
    
    if (!message) {
      throw new NotFoundException('Message not found.');  
    }

    return MessagesController;
  }
}
