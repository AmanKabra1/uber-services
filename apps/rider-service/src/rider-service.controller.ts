import { Controller, Get, Param } from '@nestjs/common';
import { RiderServiceService } from './rider-service.service';

@Controller()
export class RiderServiceController {
  constructor(private readonly riderServiceService: RiderServiceService) {}

  @Get()
  getRiderById(
    @Param() param: any
  ) {
    return {
      _id: param.id,
      firstName: "Jane",
      lastName: "Doe",
      email: "janedeo@yopmail.com"
    }
  }
}
