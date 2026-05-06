import { Module } from '@nestjs/common';
import { AssociadoService } from './associado.service';
import { AssociadoController } from './associado.controller';

@Module({
  controllers: [AssociadoController],
  providers: [AssociadoService],
})
export class AssociadoModule {}
