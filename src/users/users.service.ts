import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { User } from './entities/user.entity';
import { NotFoundError } from 'rxjs';

@Injectable()
export class UsersService {
  private users: User[] = [];
  private idCounter = 1;

  createUser(createUserDto: CreateUserDto) {
    const user = new User();
    user.id = this.idCounter++;
    user.name = createUserDto.name;
    user.email = createUserDto.email;
    user.senha = createUserDto.senha;
    this.users.push(user);
  }

  findByName(name: string) {
    return this.users.find(user => user.name === name);
  }

  findAll() {
    return this.users;
  }

  findUser(email: string, senha: string) {
    return this.users.find(user => user.email === email && user.senha === senha);
  }
  
  findById(id: number) {
    const user = this.users.find(user => user.id === id);
    if (user !== undefined && user !== null) {
      return user;
    } else {
      throw new NotFoundException(`Usuário com id ${id} não encontrado`);
    }
  }

  deleteUser(id: number) {
    const index = this.users.findIndex(user => user.id === id);
    if (index !== -1) {
      this.users.splice(index, 1);
      return { 
        message: `Usuário com id ${id} excluído com sucesso` 
      };
    } else {
      throw new NotFoundException(`Usuário com id ${id} não encontrado`);
    }
  }
}
