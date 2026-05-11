import { Controller, Get, Post, Body, Query, Param, ParseIntPipe, UseGuards, UseInterceptors, Delete } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { AuthGuard } from '../auth/auth.guard'; 
import { LoggingInterceptor } from '../common/interceptors/logging.interceptor'; 

@Controller('users')
@UseInterceptors(LoggingInterceptor) 
// Aplica o interceptor a todos os métodos do controlador no intuito de logar as requisições e respostas, 
// facilitando o monitoramento e depuração da aplicação.
export class UsersController {
  // Contrutor que injeta o serviço de usuários para ser utilizado nos métodos do controlador
  // É ele que permite acessar as funcionalidades de criação, busca e listagem de usuários definidas no serviço
  // O uso do "private readonly" garante que a instância do serviço seja imutável e acessível apenas dentro da classe
  constructor(private readonly usersService: UsersService) {}

  @Post()
  createUser(@Body() createUserDto: CreateUserDto) {
    // Método que recebe os dados de um novo usuário através do corpo da requisição,
    // utilizando o DTO de criação de usuário para validar e estruturar os dados,
    // e então chama o serviço de usuários para criar um novo usuário com as informações fornecidas
    return this.usersService.createUser(createUserDto);
  }

  @Delete(':id')
  deleteUser(@Param('id', ParseIntPipe) id: number) {
    // Método que recebe um ID de usuário como parâmetro na URL, utilizando o ParseIntPipe para garantir que o ID seja um número inteiro,
    // e então chama o serviço de usuários para excluir o usuário com esse ID,
    // retornando uma mensagem indicando que o usuário foi excluído ou lançando uma exceção caso não exista um usuário com o ID fornecido
    return this.usersService.deleteUser(id);
  }

  @Get()
  findAll() {
    // Método que retorna a lista de todos os usuários cadastrados, 
    // utilizando o serviço de usuários para buscar os dados
    return this.usersService.findAll();
  }

  @Get('name/:name')
  findByName(@Param('name') name: string) {
    // Método que recebe um nome de usuário como parâmetro na URL e utiliza o serviço de usuários para buscar um usuário com esse nome,
    // retornando o usuário encontrado ou undefined caso não exista um usuário com o nome fornecido
    return this.usersService.findByName(name);
  }

  @Get(':id')
  findById(@Param('id', ParseIntPipe) id: number) {
    // Método que recebe um ID de usuário como parâmetro na URL, utilizando o ParseIntPipe para garantir que o ID seja um número inteiro,
    // e então chama o serviço de usuários para buscar um usuário com esse ID, 
    // retornando o usuário encontrado ou lançando uma exceção caso não exista um usuário com o ID fornecido
    return this.usersService.findById(id);
  }

  @Get('search/custom')
  findUser(@Query('email') email: string, @Query('senha') senha: string) {
    // Método que recebe um email e senha como parâmetros de consulta na URL,
    // e então chama o serviço de usuários para buscar um usuário que corresponda a esses dados,
    // retornando o usuário encontrado ou undefined caso não exista um usuário com as credenciais fornecidas
    return this.usersService.findUser(email, senha);
  }

  @Get('profile/admin')
  @UseGuards(AuthGuard)
  getAdminProfile() {
    // Método protegido por um guard de autenticação, que verifica se o usuário tem um token de autorização válido antes de permitir o acesso,
    // se o guard permitir o acesso, o método retorna uma mensagem indicando que o usuário tem acesso ao perfil de administrador
    return { message: 'Você acessou o perfil de administrador' };
  }
}