import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateTemplateDto {
  @ApiProperty({
    description: 'Título do template',
    example: 'Aviso de Pagamento',
  })
  @IsString()
  @IsNotEmpty()
  titulo: string;

  @ApiProperty({
    description: 'Texto do template',
    example: 'Prezado cliente, seu pagamento está em dia.',
  })
  @IsString()
  @IsNotEmpty()
  texto: string;
}
