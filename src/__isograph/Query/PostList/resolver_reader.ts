import type {ComponentReaderArtifact, ExtractSecondParam, ReaderAst } from '@isograph/react';
import { Query__PostList__param } from './param_type';
import { PostList as resolver } from '../../../app/page';
import Query__PostListConnection__entrypoint from '../../Query/PostListConnection/entrypoint';

const readerAst: ReaderAst<Query__PostList__param> = [
  {
    kind: "LoadablySelectedField",
    alias: "PostListConnection",
    name: "PostListConnection",
    queryArguments: null,
    refetchReaderAst: [
    ],
    entrypoint: Query__PostListConnection__entrypoint,
  },
];

const artifact: ComponentReaderArtifact<
  Query__PostList__param,
  ExtractSecondParam<typeof resolver>
> = {
  kind: "ComponentReaderArtifact",
  fieldName: "Query.PostList",
  resolver,
  readerAst,
  hasUpdatable: false,
};

export default artifact;
