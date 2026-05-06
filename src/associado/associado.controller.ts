import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiBody,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { UseGuards } from '@nestjs/common';
import { AssociadoService } from './associado.service';
import { CreateAssociadoDto } from './dto/create-associado.dto';
import { UpdateAssociadoDto } from './dto/update-associado.dto';

@Controller('associado')
@ApiTags('associado')
export class AssociadoController {
  constructor(private readonly associadoService: AssociadoService) {}

  @Post()
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Criar um novo associado' })
  @ApiBody({ type: CreateAssociadoDto })
  @ApiResponse({ status: 201, description: 'Associado criado com sucesso' })
  @ApiResponse({ status: 400, description: 'Dados inválidos' })
  @ApiResponse({ status: 401, description: 'Token inválido ou ausente' })
  create(@Body() createAssociadoDto: CreateAssociadoDto) {
    return this.associadoService.create(createAssociadoDto);
  }

  @Get()
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Obter todos os associados' })
  @ApiResponse({ status: 200, description: 'Lista de associados' })
  @ApiResponse({ status: 401, description: 'Token inválido ou ausente' })
  findAll() {
    return this.associadoService.findAll();
  }

  @Get(':id')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Obter um associado por ID' })
  @ApiParam({ name: 'id', description: 'ID do associado', example: 1 })
  @ApiResponse({ status: 200, description: 'Associado encontrado' })
  @ApiResponse({ status: 401, description: 'Token inválido ou ausente' })
  @ApiResponse({ status: 404, description: 'Associado não encontrado' })
  findOne(@Param('id') id: string) {
    return this.associadoService.findOne(+id);
  }

  @Patch(':id')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Atualizar um associado' })
  @ApiParam({ name: 'id', description: 'ID do associado', example: 1 })
  @ApiBody({ type: UpdateAssociadoDto })
  @ApiResponse({ status: 200, description: 'Associado atualizado com sucesso' })
  @ApiResponse({ status: 401, description: 'Token inválido ou ausente' })
  @ApiResponse({ status: 404, description: 'Associado não encontrado' })
  update(
    @Param('id') id: string,
    @Body() updateAssociadoDto: UpdateAssociadoDto,
  ) {
    return this.associadoService.update(+id, updateAssociadoDto);
  }

  @Delete(':id')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Deletar um associado' })
  @ApiParam({ name: 'id', description: 'ID do associado', example: 1 })
  @ApiResponse({ status: 200, description: 'Associado deletado com sucesso' })
  @ApiResponse({ status: 401, description: 'Token inválido ou ausente' })
  @ApiResponse({ status: 404, description: 'Associado não encontrado' })
  remove(@Param('id') id: string) {
    return this.associadoService.remove(+id);
  }
}
