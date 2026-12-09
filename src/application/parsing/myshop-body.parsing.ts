import type { CreateMyShopInput, PatchMyShopInput } from '../ports/myshops.port';
import { parseCouponCreateBody, parseCouponPatchBody } from './coupon-body.parsing';

export function parseMyShopCreateBody(body: unknown): CreateMyShopInput {
  return parseCouponCreateBody(body);
}

export function parseMyShopPatchBody(body: unknown): PatchMyShopInput {
  return parseCouponPatchBody(body);
}