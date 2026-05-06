import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTemplateDto } from './dto/create-template.dto';
import { UpdateTemplateDto } from './dto/update-template.dto';
import { Template } from './entities/template.entity';

@Injectable()
export class TemplateService {
  private templates: Template[] = [];
  private nextId = 1;

  create(createTemplateDto: CreateTemplateDto): Template {
    const template: Template = {
      id: this.nextId++,
      ...createTemplateDto,
    };

    this.templates.push(template);
    return template;
  }

  findAll(): Template[] {
    return this.templates;
  }

  findOne(id: number): Template {
    const template = this.templates.find((item) => item.id === id);
    if (!template) {
      throw new NotFoundException(`Template #${id} não encontrado`);
    }
    return template;
  }

  update(id: number, updateTemplateDto: UpdateTemplateDto): Template {
    const template = this.findOne(id);
    Object.assign(template, updateTemplateDto);
    return template;
  }

  remove(id: number): void {
    const index = this.templates.findIndex((item) => item.id === id);
    if (index === -1) {
      throw new NotFoundException(`Template #${id} não encontrado`);
    }
    this.templates.splice(index, 1);
  }
}
