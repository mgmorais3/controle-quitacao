import { ApiProperty, OmitType } from '@nestjs/swagger';
import { CreateUsuarioDto } from './create-usuario.dto';

export class UsuarioResponseDto extends OmitType(CreateUsuarioDto, [
  'senha',
] as const) {
  @ApiProperty({ example: 1 })
  id: number;
}
