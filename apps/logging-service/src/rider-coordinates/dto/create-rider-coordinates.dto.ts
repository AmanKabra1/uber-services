import { IsNotEmpty, IsNumber, IsString } from "class-validator";

export class CreateRiderCoordinatesDTO{
    @IsNumber()
    @IsNotEmpty()
    lat: number;

    @IsNumber()
    @IsNotEmpty()
    lng: number;

    @IsString()
    @IsNotEmpty()
    rider: string;
}