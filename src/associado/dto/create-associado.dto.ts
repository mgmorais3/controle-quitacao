import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsEmail,
  IsDateString,
} from 'class-validator';

export class CreateAssociadoDto {
  @ApiProperty({ description: 'Nome do associado', example: 'João Silva' })
  @IsString()
  @IsOptional()
  nome?: string;

  @ApiProperty({
    description: 'Telefone do associado',
    example: '+55 11 99999-9999',
  })
  @IsString()
  @IsNotEmpty()
  telefone: string;

  @ApiProperty({
    description: 'Data em que o associado está adimplente',
    example: '2026-05-03',
    required: false,
    type: String,
    format: 'date',
  })
  @IsOptional()
  @IsDateString()
  dataAdimplente?: string;

  @ApiProperty({
    description: 'Email do associado',
    example: 'joao.silva@email.com',
    required: false,
  })
  @IsOptional()
  @IsEmail()
  email?: string;
}
