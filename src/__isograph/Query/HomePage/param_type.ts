import { type Query__PostList__output_type } from '../../Query/PostList/output_type';

export type Query__HomePage__param = {
  readonly data: {
    readonly __typename: 'Query',
    readonly PostList: Query__PostList__output_type,
  },
  readonly parameters: Record<PropertyKey, never>,
};
