import { IsEmail, Length } from "class-validator";

class UserDto {
  @IsEmail()
  email!: string;

  @Length(3, 20)
  name!: string;
}

export default UserDto;