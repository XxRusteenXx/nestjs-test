import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsString, Length } from "class-validator";

export class CreateUserDto {
  @ApiProperty({example: "lol@lol.com", description: "email address"})
  @IsString({message: "Should be a string"})
  @IsEmail({}, {message: "Should be an email"})
  readonly email: string;
  
  @IsString()
  @Length(4, 16, {message: "Not less that 4 and not more that 16 characters"})
  @ApiProperty({example: "123", description: "User password"})
  readonly password: string;
}