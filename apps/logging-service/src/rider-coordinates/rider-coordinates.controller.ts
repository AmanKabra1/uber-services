import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { CreateRiderCoordinatesDTO } from './dto/create-rider-coordinates.dto';
import { RiderCoordinatesService } from './rider-coordinates.service';

@Controller('rider-coordinates')
export class RiderCoordinatesController {
    constructor(
        private riderCoordinatesService: RiderCoordinatesService 
    ){}
    @Get()
    getRiderCoordinates(@Param() param: any){
        return this.riderCoordinatesService.getCoordinates(param.id);
    }
    @Post()
    async savedRiderCoordinates(
        @Body() dto: CreateRiderCoordinatesDTO
    ){
        return this.riderCoordinatesService.savedRiderCoordinates(dto);
    }
}
