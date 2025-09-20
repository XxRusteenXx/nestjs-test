import { ApiProperty } from "@nestjs/swagger";
import { BelongsToMany, Column, DataType, Model, Table } from "sequelize-typescript";
import { UsersRoles } from "src/many-to-many-relationships/user-roles.model";
import { User } from "src/users/users.model";

interface RoleCreationAttrs {
  value: string;
  description: string;
}

@Table({tableName: "roles"})
export class Role extends Model<Role, RoleCreationAttrs> {
  @ApiProperty({example: "ADMIN", description: "Role value of the user"})
  @Column({
    type: DataType.STRING,
    unique: true,
    allowNull: false
  })
  declare value: string;

  @ApiProperty({example: "Administrator", description: "Description of the role"})
  @Column({
    type: DataType.STRING,
    allowNull: false
  })
  declare description: string;

  @BelongsToMany(() => User, () => UsersRoles)
  users: User[];
}