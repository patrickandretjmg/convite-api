import { UserRepository } from '../repositories/UserRepository';
import { UserRole } from '../entities/Auth';

export class UserService {
  private userRepository: UserRepository;

  constructor() {
    this.userRepository = new UserRepository();
  }

  async promoteToAdmin(userId: string, requestingUserId: string, requestingUserRole: UserRole) {
    if (requestingUserRole !== UserRole.ADMIN) {
      throw new Error('Apenas administradores podem promover usuários');
    }

    if (userId === requestingUserId) {
      throw new Error('Você não pode alterar seu próprio perfil');
    }

    const user = await this.userRepository.findById(userId);

    if (!user) {
      throw new Error('Usuário não encontrado');
    }

    if (user.role === UserRole.ADMIN) {
      throw new Error('Usuário já é administrador');
    }

    return await this.userRepository.updateRole(userId, UserRole.ADMIN);
  }

  async demoteToUser(userId: string, requestingUserId: string, requestingUserRole: UserRole) {
    if (requestingUserRole !== UserRole.ADMIN) {
      throw new Error('Apenas administradores podem rebaixar usuários');
    }

    if (userId === requestingUserId) {
      throw new Error('Você não pode alterar seu próprio perfil');
    }

    const user = await this.userRepository.findById(userId);

    if (!user) {
      throw new Error('Usuário não encontrado');
    }

    if (user.role === UserRole.USER) {
      throw new Error('Usuário já é um usuário comum');
    }

    return await this.userRepository.updateRole(userId, UserRole.USER);
  }

  async getAllUsers(requestingUserRole: UserRole) {
    if (requestingUserRole !== UserRole.ADMIN) {
      throw new Error('Apenas administradores podem listar todos os usuários');
    }

    return await this.userRepository.findAll();
  }
}
