import type { IMyShopsRepository } from '../../ports/myshops.port';

const NOT_FOUND = 'NotFoundException';

export class DeleteMyShopUseCase {
  constructor(private readonly myShops: IMyShopsRepository) {}

  async execute(myShopId: number): Promise<void> {
    const deleted = await this.myShops.deleteById(myShopId);
    if (!deleted) {
      const err = new Error('Loja não encontrada.');
      err.name = NOT_FOUND;
      throw err;
    }
  }
}