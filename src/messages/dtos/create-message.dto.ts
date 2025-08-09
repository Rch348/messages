import { IsString } from 'class-validator';

// VALIDATION PIPE :
// 2. Utiliser class-validator pour valider l'instance.
// VALIDATION AUTOMATIQUE.
// 2. Créer une classe décrivant les différentes propriétés que le corps de la requête doit avoir.
export class CreateMessageDto {
  // 3. Ajouter des règles de validation à la classe.
  @IsString()
  content: string
}