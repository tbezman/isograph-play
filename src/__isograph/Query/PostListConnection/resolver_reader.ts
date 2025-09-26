import type { EagerReaderArtifact, ReaderAst } from '@isograph/react';
import { Query__PostListConnection__param } from './param_type';
import { Query__PostListConnection__output_type } from './output_type';
import { PostListConnection as resolver } from '../../../app/page';
import Post__PostCard__resolver_reader from '../../Post/PostCard/resolver_reader';

const readerAst: ReaderAst<Query__PostListConnection__param> = [
  {
    kind: "Linked",
    fieldName: "posts",
    alias: null,
    arguments: [
      [
        "first",
        { kind: "Variable", name: "first" },
      ],

      [
        "after",
        { kind: "Variable", name: "after" },
      ],
    ],
    condition: null,
    isUpdatable: false,
    refetchQueryIndex: null,
    selections: [
      {
        kind: "Linked",
        fieldName: "pageInfo",
        alias: null,
        arguments: null,
        condition: null,
        isUpdatable: false,
        refetchQueryIndex: null,
        selections: [
          {
            kind: "Scalar",
            fieldName: "hasNextPage",
            alias: null,
            arguments: null,
            isUpdatable: false,
          },
          {
            kind: "Scalar",
            fieldName: "endCursor",
            alias: null,
            arguments: null,
            isUpdatable: false,
          },
        ],
      },
      {
        kind: "Linked",
        fieldName: "edges",
        alias: null,
        arguments: null,
        condition: null,
        isUpdatable: false,
        refetchQueryIndex: null,
        selections: [
          {
            kind: "Linked",
            fieldName: "node",
            alias: null,
            arguments: null,
            condition: null,
            isUpdatable: false,
            refetchQueryIndex: null,
            selections: [
              {
                kind: "Resolver",
                alias: "PostCard",
                arguments: null,
                readerArtifact: Post__PostCard__resolver_reader,
                usedRefetchQueries: [],
              },
            ],
          },
        ],
      },
    ],
  },
];

const artifact: EagerReaderArtifact<
  Query__PostListConnection__param,
  Query__PostListConnection__output_type
> = {
  kind: "EagerReaderArtifact",
  fieldName: "Query.PostListConnection",
  resolver,
  readerAst,
  hasUpdatable: false,
};

export default artifact;
