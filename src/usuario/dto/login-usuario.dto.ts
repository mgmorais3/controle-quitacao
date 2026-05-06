import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  ValidateIf,
} from 'class-validator';

export class LoginUsuarioDto {
  @ApiPropertyOptional({
    description: 'Email do usuário',
    example: 'ana.pereira@email.com',
  })
  @ValidateIf((obj: LoginUsuarioDto) => !obj.telefone)
  @IsEmail()
  @IsNotEmpty()
  @IsOptional()
  email?: string;

  @ApiPropertyOptional({
    description: 'Telefone do usuário',
    example: '+55 11 98765-4321',
  })
  @ValidateIf((obj: LoginUsuarioDto) => !obj.email)
  @IsString()
  @IsNotEmpty()
  @IsOptional()
  telefone?: string;

  @ApiProperty({ description: 'Senha do usuário', example: 'SenhaSegura123!' })
  @IsString()
  @IsNotEmpty()
  senha: string;
}
