import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { UsuarioService } from './usuario.service';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private readonly usuarioService: UsuarioService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: 'secretKey',
    });
  }

  validate(payload: { sub: number; email?: string; telefone?: string }) {
    try {
      const usuario = this.usuarioService.findOne(payload.sub);
      if (!usuario) {
        throw new UnauthorizedException('Usuário não encontrado');
      }
      const { senha, ...result } = usuario;
      void senha;
      return result;
    } catch {
      throw new UnauthorizedException('Token inválido');
    }
  }
}
