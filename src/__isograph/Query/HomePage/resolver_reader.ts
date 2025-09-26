import type {ComponentReaderArtifact, ExtractSecondParam, ReaderAst } from '@isograph/react';
import { Query__HomePage__param } from './param_type';
import { HomePage as resolver } from '../../../app/page';
import Query__PostList__resolver_reader from '../../Query/PostList/resolver_reader';

const readerAst: ReaderAst<Query__HomePage__param> = [
  {
    kind: "Scalar",
    fieldName: "__typename",
    alias: null,
    arguments: null,
    isUpdatable: false,
  },
  {
    kind: "Resolver",
    alias: "PostList",
    arguments: null,
    readerArtifact: Query__PostList__resolver_reader,
    usedRefetchQueries: [],
  },
];

const artifact: ComponentReaderArtifact<
  Query__HomePage__param,
  ExtractSecondParam<typeof resolver>
> = {
  kind: "ComponentReaderArtifact",
  fieldName: "Query.HomePage",
  resolver,
  readerAst,
  hasUpdatable: false,
};

export default artifact;
