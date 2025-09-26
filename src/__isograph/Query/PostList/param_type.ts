import { type Query__PostListConnection__output_type } from '../../Query/PostListConnection/output_type';
import { type LoadableField, type ExtractParameters } from '@isograph/react';
import { type Query__PostListConnection__param } from '../../Query/PostListConnection/param_type';

export type Query__PostList__param = {
  readonly data: {
    readonly PostListConnection: LoadableField<
      Query__PostListConnection__param,
      Query__PostListConnection__output_type
    >,
  },
  readonly parameters: Record<PropertyKey, never>,
};
