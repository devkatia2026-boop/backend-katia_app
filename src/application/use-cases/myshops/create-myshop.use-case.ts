import { parseMyShopCreateBody } from '../../parsing/myshop-body.parsing';
import type { IContentStudentsNotifier } from '../../ports/content-students-notifier.port';
import type { IMyShopsRepository, MyShopDTO } from '../../ports/myshops.port';

export class CreateMyShopUseCase {
  constructor(
    private readonly myShops: IMyShopsRepository,
    private readonly contentStudentsNotifier: IContentStudentsNotifier,
  ) {}

  async execute(body: unknown): Promise<MyShopDTO> {
    const input = parseMyShopCreateBody(body);
    const created = await this.myShops.create(input);
    try {
      await this.contentStudentsNotifier.notifyMyShopCreated(created.id);
    } catch (err) {
      console.error('[content-notifications] notifyMyShopCreated:', err);
    }
    return created;
  }
}