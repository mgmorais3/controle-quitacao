import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class CreateUsuarioDto {
  @ApiProperty({ description: 'Nome do usuário', example: 'Ana Pereira' })
  @IsString()
  @IsNotEmpty()
  nome: string;

  @ApiProperty({ description: 'Organização do usuário', example: 'Acme Corp' })
  @IsString()
  @IsNotEmpty()
  organizacao: string;

  @ApiProperty({
    description: 'Email do usuário',
    example: 'ana.pereira@email.com',
  })
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @ApiProperty({
    description: 'Telefone do usuário',
    example: '+55 11 98765-4321',
  })
  @IsString()
  @IsNotEmpty()
  telefone: string;

  @ApiProperty({ description: 'Senha do usuário', example: 'SenhaSegura123!' })
  @IsString()
  @IsNotEmpty()
  senha: string;
}
