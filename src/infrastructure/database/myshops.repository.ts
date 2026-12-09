import type { WhereOptions } from 'sequelize';
import type { DatabaseModels } from './models';
import type {
  CreateMyShopInput,
  IMyShopsRepository,
  MyShopDTO,
  MyShopListFilters,
  PatchMyShopInput,
} from '../../application/ports/myshops.port';
import type { PagedList } from '../../application/ports/social-feed.port';

const ATTR = [
  'id',
  'status',
  'photo',
  'site',
  'code',
  'site_name',
  'percentage',
  'description',
  'created_at',
] as const;

function buildWhere(filters?: MyShopListFilters): WhereOptions {
  const where: WhereOptions = {};
  if (filters?.activeOnly) {
    where.status = true;
  }
  return where;
}

export class SequelizeMyShopsRepository implements IMyShopsRepository {
  constructor(private readonly models: Pick<DatabaseModels, 'MyShop'>) {}

  async listPaged(
    page: number,
    pageSize: number,
    filters?: MyShopListFilters,
  ): Promise<PagedList<MyShopDTO>> {
    const offset = (page - 1) * pageSize;
    const where = buildWhere(filters);
    const [total, rows] = await Promise.all([
      this.models.MyShop.count({ where }),
      this.models.MyShop.findAll({
        attributes: [...ATTR],
        where,
        order: [
          ['created_at', 'DESC'],
          ['id', 'DESC'],
        ],
        limit: pageSize,
        offset,
        raw: true,
      }) as Promise<MyShopDTO[]>,
    ]);
    return { items: rows, total, page, pageSize };
  }

  async findById(myShopId: number): Promise<MyShopDTO | null> {
    const row = await this.models.MyShop.findByPk(myShopId, { attributes: [...ATTR], raw: true });
    return row ? (row as MyShopDTO) : null;
  }

  async create(input: CreateMyShopInput): Promise<MyShopDTO> {
    const row = await this.models.MyShop.create(input);
    return row.get({ plain: true }) as MyShopDTO;
  }

  async update(myShopId: number, patch: PatchMyShopInput): Promise<MyShopDTO> {
    const [n] = await this.models.MyShop.update(patch, { where: { id: myShopId } });
    if (n === 0) {
      const err = new Error('Loja não encontrada.');
      err.name = 'NotFoundException';
      throw err;
    }
    const row = await this.models.MyShop.findByPk(myShopId, { attributes: [...ATTR] });
    return row!.get({ plain: true }) as MyShopDTO;
  }

  async deleteById(myShopId: number): Promise<boolean> {
    const n = await this.models.MyShop.destroy({ where: { id: myShopId } });
    return n > 0;
  }
}