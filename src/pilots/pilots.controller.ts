/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unsafe-call */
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
import { PilotsService } from './pilots.service';
import { CreatePilotDto } from './dto/create-pilot.dto';
import { UpdatePilotDto } from './dto/update-pilot.dto';
import { AdminGuard } from '../auth/guards/admin.guard';
import { KeycloakAuthGuard } from '../auth/guards/keycloak-auth.guard';

@Controller('pilots')
export class PilotsController {
  constructor(private readonly pilotsService: PilotsService) {}

  @Post()
  @UseGuards(KeycloakAuthGuard, AdminGuard)
  create(@Body() createPilotDto: CreatePilotDto) {
    return this.pilotsService.create(createPilotDto);
  }

  @Get()
  findAll() {
    return this.pilotsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.pilotsService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(KeycloakAuthGuard, AdminGuard)
  update(@Param('id') id: string, @Body() updatePilotDto: UpdatePilotDto) {
    return this.pilotsService.update(id, updatePilotDto);
  }

  @Delete(':id')
  @UseGuards(KeycloakAuthGuard, AdminGuard)
  remove(@Param('id') id: string) {
    return this.pilotsService.remove(id);
  }

  @Get('ranking/circuit/:circuitId')
  async getPilotRankingForCircuit(@Param('circuitId') circuitId: string) {
    return this.pilotsService.getPilotRankingForCircuit(circuitId);
  }

    @Get('ranking/all')
  async getAllPilotsRankings() {
    return this.pilotsService.getAllCircuitsRankings();
  }
}
