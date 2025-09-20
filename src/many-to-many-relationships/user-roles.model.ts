import { Column, DataType, ForeignKey, Model, Table } from "sequelize-typescript";
import { Role } from "src/roles/roles.model";
import { User } from "src/users/users.model";

@Table({tableName: "users_roles", createdAt: false, updatedAt: false})
export class UsersRoles extends Model<UsersRoles> {
  @ForeignKey(() => Role)
  @Column({type: DataType.INTEGER})
  roleId: number;

  @ForeignKey(() => User)
  @Column({type: DataType.INTEGER})
  userId: number;
}