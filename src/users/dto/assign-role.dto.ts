import { IsNumber, IsString } from "class-validator";

export class AssignRoleDto {
  @IsString({message: "The role value should be string"})
  readonly value: string;
  @IsNumber({}, {message: "Id of the user should be a number"})
  readonly id: number;
}