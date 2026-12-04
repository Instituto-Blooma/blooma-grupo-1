import { components } from '../_generated/api';
import type { QueryCtx } from '../_generated/server';
import { tenantsClient } from './tenantsClient';

type OrganizationSort = 'name' | 'createdAt' | 'slug';
type OrganizationStatus = 'active' | 'suspended' | 'archived';

/**
 * Every hospital in the deployment, not only the ones `userId` belongs to.
 * Platform admins are outside hospital membership, so the membership list is empty
 * for an admin who did not create the hospital.
 */
export async function listEveryOrganization(
  ctx: QueryCtx,
  userId: string,
  options?: {
    status?: OrganizationStatus;
    sortBy?: OrganizationSort;
    sortOrder?: 'asc' | 'desc';
  }
) {
  const collected = [];
  let cursor: string | null = null;

  for (;;) {
    const page: { page: string[]; isDone: boolean; continueCursor: string } = await ctx.runQuery(
      components.tenants.organizations.listAllOrganizationIds,
      { paginationOpts: { numItems: 100, cursor } }
    );

    for (const organizationId of page.page) {
      const org = await tenantsClient.getOrganization(ctx, organizationId);
      if (!org) {
        continue;
      }
      if (options?.status !== undefined && org.status !== options.status) {
        continue;
      }
      const member = await tenantsClient.getMember(ctx, organizationId, userId);
      collected.push({
        ...org,
        role: member?.role ?? 'platform_admin',
      });
    }

    if (page.isDone || page.continueCursor === cursor) {
      break;
    }
    cursor = page.continueCursor;
  }

  const sortBy = options?.sortBy ?? 'name';
  const order = options?.sortOrder === 'desc' ? -1 : 1;
  collected.sort((a, b) => {
    const left = sortBy === 'slug' ? a.slug : sortBy === 'createdAt' ? a._creationTime : a.name;
    const right = sortBy === 'slug' ? b.slug : sortBy === 'createdAt' ? b._creationTime : b.name;
    if (left < right) {
      return -order;
    }
    if (left > right) {
      return order;
    }
    return 0;
  });

  return collected;
}
