import { assertActiveForStudent } from '../../parsing/content-viewer.parsing';
import type { ContentViewerRole } from '../../parsing/content-viewer.parsing';
import type { IMyShopsRepository, MyShopDTO } from '../../ports/myshops.port';

const NOT_FOUND = 'NotFoundException';

export class GetMyShopUseCase {
  constructor(private readonly myShops: IMyShopsRepository) {}

  async execute(myShopId: number, role: ContentViewerRole): Promise<MyShopDTO> {
    const row = await this.myShops.findById(myShopId);
    if (!row) {
      const err = new Error('Loja não encontrada.');
      err.name = NOT_FOUND;
      throw err;
    }
    if (role === 'student') {
      assertActiveForStudent(row.status, 'Loja não encontrada.');
    }
    return row;
  }
}