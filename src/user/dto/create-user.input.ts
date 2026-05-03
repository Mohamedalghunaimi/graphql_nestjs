/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable prettier/prettier */
import { InputType,  Field } from '@nestjs/graphql';
import { Transform } from 'class-transformer';
import { IsEmail, IsNotEmpty, IsString, Matches, MaxLength, MinLength } from 'class-validator';
@InputType()
export class CreateUserInput {
  @Field(() => String,{ nullable: false , description: 'The name of the user' })
  @IsString()
  @IsNotEmpty()
  @MinLength(8, { message: 'Name must be at least 8 characters long' })
  @MaxLength(50, { message: 'Name must be at most 50 characters long' })
  name!: string;

  @Field(() => String,{ nullable: false , description: 'The email of the user' })
  @IsString()
  @IsNotEmpty()
  @IsEmail({}, { message: 'Email must be a valid email address' })
  @Transform(({ value }: { value: string }): string => value.toLowerCase().trim())
  email!: string;

  @Field(() => String,{ nullable: false , description: 'The password of the user' })
  @IsString()
  @IsNotEmpty()
  @Matches(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*?&]{8,}$/, {
      message:
      'Password must contain at least one letter and one number',
  })
  @Matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/,
      {
      message:
          'Password must contain uppercase, lowercase, number and special character',
      },
  )
  @MinLength(8)
  password!: string;

}
