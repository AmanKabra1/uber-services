import { Inject, Injectable } from '@nestjs/common';
import { CreateRiderCoordinatesDTO } from './dto/create-rider-coordinates.dto';
import { InjectModel } from '@nestjs/mongoose';
import { RiderCoordinates } from './schemas/rider-coordinates.schemas';
import { RiderCoordinatesModule } from './rider-coordinates.module';
import { Model } from 'mongoose';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class RiderCoordinatesService {
    constructor(
        @InjectModel(RiderCoordinates.name)
        private readonly riderCoordinatesModel: Model<RiderCoordinates>,
        @Inject('RIDER_SERVICE') private client: ClientProxy
    ){}

    async getCoordinates(riderId: string) {
        const coordinates = await this.riderCoordinatesModel.find({rider: riderId});
        const pattern = { cmd: 'get-rider' };
        const payload = { id: riderId }
        const rider = await firstValueFrom(this.client.send(pattern, payload));
        return {coordinates,rider}
    }
    async savedRiderCoordinates(dto: CreateRiderCoordinatesDTO) {
        return await this.riderCoordinatesModel.create(dto);
    }
}
