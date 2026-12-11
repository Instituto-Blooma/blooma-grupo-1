import {
  type AuthProviderConfig,
  type GenericActionCtxWithAuthConfig,
} from '@convex-dev/auth/server';
import { ConvexCredentials } from '@convex-dev/auth/providers/ConvexCredentials';
import { internal } from '../_generated/api';
import type { DataModel } from '../_generated/dataModel';

/**
 * "Testar o IstmoMed": signs in without Google as the shared visitor account, which is a member
 * of the test hospital (Hospital Blooma). Used by the QR Code at the end of the pitch.
 */
export function createVisitorProvider(): AuthProviderConfig {
  return ConvexCredentials({
    id: 'visitante',
    authorize: async (_credentials, ctx: GenericActionCtxWithAuthConfig<DataModel>) => {
      const userId = await ctx.runMutation(internal.visitor.ensureVisitor, {});
      return { userId };
    },
  });
}
