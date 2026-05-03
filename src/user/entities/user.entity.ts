/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unsafe-call */
import { ObjectType, Field } from '@nestjs/graphql';

@ObjectType()
export class User {
  @Field(() => String,{ nullable: false , description: 'The unique identifier of the user' })
  id!: string;

  @Field(() => String,{ nullable: false , description: 'The name of the user' })
  name!: string;

  @Field(() => String,{ nullable: false , description: 'The email of the user' })
  email!: string;



  @Field(() => Date,{ nullable: false , description: 'The date when the user was created' })
  createdAt!: Date;
}
