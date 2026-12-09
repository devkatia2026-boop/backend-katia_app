import type { PagedList } from './social-feed.port';

export type MyShopDTO = {
  id: number;
  status: boolean | null;
  photo: string | null;
  site: string | null;
  code: string | null;
  site_name: string | null;
  percentage: string | null;
  description: string | null;
  created_at: Date;
};

export type CreateMyShopInput = {
  status: boolean | null;
  photo: string | null;
  site: string | null;
  code: string | null;
  site_name: string | null;
  percentage: string | null;
  description: string | null;
};

export type PatchMyShopInput = Partial<CreateMyShopInput>;

export type MyShopListFilters = {
  activeOnly?: boolean;
};

export interface IMyShopsRepository {
  listPaged(page: number, pageSize: number, filters?: MyShopListFilters): Promise<PagedList<MyShopDTO>>;
  findById(myShopId: number): Promise<MyShopDTO | null>;
  create(input: CreateMyShopInput): Promise<MyShopDTO>;
  update(myShopId: number, patch: PatchMyShopInput): Promise<MyShopDTO>;
  deleteById(myShopId: number): Promise<boolean>;
}