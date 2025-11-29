/* eslint-disable prettier/prettier */
import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { CircuitsService } from './circuits.service';
import { CreateCircuitDto } from './dto/create-circuit.dto';
import { UpdateCircuitDto } from './dto/update-circuit.dto';
import { KeycloakAuthGuard } from '../auth/guards/keycloak-auth.guard';
import { AdminGuard } from '../auth/guards/admin.guard';

@Controller('circuits')
export class CircuitsController {
  constructor(private readonly circuitsService: CircuitsService) {}

  @Post()
  @UseGuards(KeycloakAuthGuard, AdminGuard)
  create(@Body() createCircuitDto: CreateCircuitDto) {
    return this.circuitsService.create(createCircuitDto);
  }

  @Get()
  findAll() {
    return this.circuitsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.circuitsService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(KeycloakAuthGuard, AdminGuard)
  update(@Param('id') id: string, @Body() updateCircuitDto: UpdateCircuitDto) {
    return this.circuitsService.update(id, updateCircuitDto);
  }

  @Delete(':id')
  @UseGuards(KeycloakAuthGuard, AdminGuard)
  remove(@Param('id') id: string) {
    return this.circuitsService.remove(id);
  }
}
