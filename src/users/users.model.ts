import { ApiProperty } from "@nestjs/swagger";
import { BelongsToMany, Column, DataType, HasMany, Model, Table } from "sequelize-typescript";
import { UsersRoles } from "src/many-to-many-relationships/user-roles.model";
import { Post } from "src/posts/posts.model";
import { Role } from "src/roles/roles.model";

interface UserCreationAttrs {
  email: string;
  password: string;
}

@Table({tableName: "users"})
export class User extends Model<User, UserCreationAttrs> {
  @ApiProperty({example: "lol@lol.com", description: "email address"})
  @Column({
    type: DataType.STRING,
    unique: true,
    allowNull: false
  })
  declare email: string;

  @ApiProperty({example: "123", description: "User password"})
  @Column({
    type: DataType.STRING,
    allowNull: false
  })
  declare password: string;

  @ApiProperty({example: true, description: "Is the user is banned"})
  @Column({
    type: DataType.BOOLEAN,
    defaultValue: false
  })
  declare banned: boolean;

  @ApiProperty({example: "For cheating", description: "Reason of the ban"})
  @Column({
    type: DataType.STRING,
    allowNull: true
  })
  declare banReason: string;

  @BelongsToMany(() => Role, () => UsersRoles)
  declare roles: Role[];

  @HasMany(() => Post)
  posts: Post[];
}