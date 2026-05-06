import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsuarioModule } from './usuario/usuario.module';
import { TemplateModule } from './template/template.module';
import { AssociadoModule } from './associado/associado.module';

@Module({
  imports: [UsuarioModule, TemplateModule, AssociadoModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
