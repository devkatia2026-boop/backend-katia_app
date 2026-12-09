import { parseMyShopPatchBody } from '../../parsing/myshop-body.parsing';
import type { IMyShopsRepository, MyShopDTO } from '../../ports/myshops.port';

export class UpdateMyShopUseCase {
  constructor(private readonly myShops: IMyShopsRepository) {}

  execute(myShopId: number, body: unknown): Promise<MyShopDTO> {
    const patch = parseMyShopPatchBody(body);
    return this.myShops.update(myShopId, patch);
  }
}