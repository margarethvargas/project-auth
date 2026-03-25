import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserRepository } from '../../../../domain/repositories/user.repository';
import { User } from '../../../../domain/entities/user.entity';
import { UserOrmEntity } from '../entities/user.orm-entity';

@Injectable()
export class TypeOrmUserRepository implements UserRepository {
  constructor(
    @InjectRepository(UserOrmEntity)
    private readonly repo: Repository<UserOrmEntity>,
  ) {}

  async findAll(): Promise<User[]> {
    const orms = await this.repo.find();
    return orms.map((orm) => new User(orm.id, orm.name, orm.email, orm.createdAt));
  }

  async findById(id: string): Promise<User | null> {
    const orm = await this.repo.findOne({ where: { id } });
    if (!orm) return null;
    return new User(orm.id, orm.name, orm.email, orm.createdAt);
  }

  async create(user: User): Promise<void> {
    const orm    = new UserOrmEntity();
    orm.id        = user.id;
    orm.name      = user.name;
    orm.email     = user.email;
    orm.createdAt = user.createdAt;
    await this.repo.save(orm);
  }

  async update(user: User): Promise<void> {
    await this.repo.save({
      id:    user.id,
      name:  user.name,
      email: user.email,
    });
  }

  async delete(id: string): Promise<void> {
    await this.repo.delete({ id });
  }

  async findByEmail(email: string): Promise<User | null> {
      const orm = await this.repo.findOne({ where: {email}});
      if (!orm) return null;
      return new User(orm.id, orm.name, orm.email, orm.createdAt);
  }
}