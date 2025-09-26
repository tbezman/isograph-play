import { type Post__PostCard__output_type } from '../../Post/PostCard/output_type';
import type { Query__PostListConnection__parameters } from './parameters_type';

export type Query__PostListConnection__param = {
  readonly data: {
    readonly posts: ({
      readonly pageInfo: {
        readonly hasNextPage: boolean,
        readonly endCursor: (string | null),
      },
      readonly edges: (ReadonlyArray<({
        readonly node: ({
          readonly PostCard: Post__PostCard__output_type,
        } | null),
      } | null)> | null),
    } | null),
  },
  readonly parameters: Query__PostListConnection__parameters,
};
