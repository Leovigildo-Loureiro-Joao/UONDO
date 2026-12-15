import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class GoogleLoginDto {
  @IsNotEmpty()
  @IsString()
  id_token!: string;
}

export class LinkGoogleDto {
  @IsNotEmpty()
  @IsString()
  id_token!: string;

  @IsEmail()
  @IsNotEmpty()
  email!: string;
}
