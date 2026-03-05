import { Injectable } from '@nestjs/common';
import { ProductsService } from 'src/products/products.service';
import { initialData } from './data/seed-data';
import { Product } from 'src/products/entities/product.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/auth/entities/user.entity';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';

@Injectable()
export class SeedService {
  constructor(
    private readonly productsService: ProductsService,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) { }
  async runSeed() {
    await this.deleteTables();
    const adminUser = await this.insertUsers();
    await this.insertNewProducts( adminUser );
    return 'EXECUTING SEED';
  }

  private async insertNewProducts(user: User) {

    const seedProducts = initialData.products;
    const insertPromises = seedProducts.map( product => 
      this.productsService.create(product, user)
    );
    
    await Promise.all(insertPromises);
    return true;
  }

private async insertUsers() {
  const seedUsers = initialData.users;

  const users = await Promise.all(
    seedUsers.map(async user => {
      const hashedPassword = await bcrypt.hash(user.password, 10);

      return this.userRepository.create({
        ...user,
        password: hashedPassword,
      });
    })
  );

  const dbUsers = await this.userRepository.save(users);

  return dbUsers[0];
}

  private async deleteTables() {

    await this.productsService.deleteAllProducts();

    const queryBuilder = this.userRepository.createQueryBuilder();
    await queryBuilder
      .delete()
      .where({})
      .execute()

  }

}
