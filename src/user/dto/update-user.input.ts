/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable prettier/prettier */
import { InputType,  Field } from '@nestjs/graphql';
import { Transform } from 'class-transformer';
import { IsEmail, IsNotEmpty, IsOptional, IsString, Matches, MaxLength, MinLength } from 'class-validator';
@InputType()
export class UpdateUserInput {
  @Field(() => String ,{ nullable: true })
  @IsString()
  @IsNotEmpty()
  @MinLength(8, { message: 'Name must be at least 8 characters long' })
  @MaxLength(50, { message: 'Name must be at most 50 characters long' })
  @IsOptional({ message: 'Name is optional' })
  name?: string;

  @Field(() => String ,{ nullable: true })
  @IsString()
  @IsNotEmpty()
  @IsEmail({}, { message: 'Email must be a valid email address' })
  @Transform(({ value }: { value: string }): string => value.toLowerCase().trim())
  @IsOptional({ message: 'Email is optional' })
  email?: string;

  @Field(() => String ,{ nullable: true })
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
  @IsOptional({ message: 'Password is optional' })
  password?: string;

}
