import {
  BadRequestException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { LoginUsuarioDto } from './dto/login-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';
import { Usuario } from './entities/usuario.entity';

@Injectable()
export class UsuarioService {
  private usuarios: Usuario[] = [];
  private nextId = 1;

  constructor(private readonly jwtService: JwtService) {}

  create(createUsuarioDto: CreateUsuarioDto): Usuario {
    const usuario: Usuario = {
      id: this.nextId++,
      ...createUsuarioDto,
    };

    this.usuarios.push(usuario);
    return usuario;
  }

  findAll(): Usuario[] {
    return this.usuarios;
  }

  findOne(id: number): Usuario {
    const usuario = this.usuarios.find((item) => item.id === id);
    if (!usuario) {
      throw new NotFoundException(`Usuário #${id} não encontrado`);
    }
    return usuario;
  }

  authenticate(loginUsuarioDto: LoginUsuarioDto): Usuario {
    const { email, telefone, senha } = loginUsuarioDto;

    if (!email && !telefone) {
      throw new BadRequestException(
        'Informe email ou telefone para autenticação',
      );
    }

    const usuario = this.usuarios.find((item) => {
      if (email) {
        return item.email === email;
      }
      return item.telefone === telefone;
    });

    if (!usuario || usuario.senha !== senha) {
      throw new UnauthorizedException('Credenciais inválidas');
    }

    return usuario;
  }

  login(usuario: Usuario) {
    const payload = {
      sub: usuario.id,

      email: usuario.email,

      telefone: usuario.telefone,
    };

    return {
      access_token: this.jwtService.sign(payload),
    };
  }

  findByLogin(email?: string, telefone?: string): Usuario | undefined {
    return this.usuarios.find((item) => {
      if (email) {
        return item.email === email;
      }
      return telefone ? item.telefone === telefone : false;
    });
  }

  update(id: number, updateUsuarioDto: UpdateUsuarioDto): Usuario {
    const usuario = this.findOne(id);
    Object.assign(usuario, updateUsuarioDto);
    return usuario;
  }

  remove(id: number): void {
    const index = this.usuarios.findIndex((item) => item.id === id);
    if (index === -1) {
      throw new NotFoundException(`Usuário #${id} não encontrado`);
    }
    this.usuarios.splice(index, 1);
  }
}
