import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateAssociadoDto } from './dto/create-associado.dto';
import { UpdateAssociadoDto } from './dto/update-associado.dto';
import { Associado } from './entities/associado.entity';

@Injectable()
export class AssociadoService {
  private associados: Associado[] = [];
  private nextId = 1;

  create(createAssociadoDto: CreateAssociadoDto): Associado {
    const associado: Associado = {
      id: this.nextId++,
      ...createAssociadoDto,
    };

    this.associados.push(associado);
    return associado;
  }

  findAll(): Associado[] {
    return this.associados;
  }

  findOne(id: number): Associado {
    const associado = this.associados.find((item) => item.id === id);
    if (!associado) {
      throw new NotFoundException(`Associado #${id} não encontrado`);
    }
    return associado;
  }

  update(id: number, updateAssociadoDto: UpdateAssociadoDto): Associado {
    const associado = this.findOne(id);
    Object.assign(associado, updateAssociadoDto);
    return associado;
  }

  remove(id: number): void {
    const index = this.associados.findIndex((item) => item.id === id);
    if (index === -1) {
      throw new NotFoundException(`Associado #${id} não encontrado`);
    }
    this.associados.splice(index, 1);
  }
}
