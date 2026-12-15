import {IsNotEmpty, IsString, IsUUID } from "class-validator";

export class EditPassword {
    @IsUUID()
    @IsNotEmpty()
    id!: string;

    @IsNotEmpty()
    @IsString()
    old_hash!: string;
    
    @IsString()
    @IsString()
    new_hash!: string ;

}