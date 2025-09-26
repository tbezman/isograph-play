import type {NormalizationAst} from '@isograph/react';
const normalizationAst: NormalizationAst = {
  kind: "NormalizationAst",
  selections: [
    {
      kind: "Linked",
      fieldName: "posts",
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
      concreteType: "QueryPostsConnection",
      selections: [
        {
          kind: "Linked",
          fieldName: "edges",
          arguments: null,
          concreteType: "QueryPostsConnectionEdge",
          selections: [
            {
              kind: "Linked",
              fieldName: "node",
              arguments: null,
              concreteType: "Post",
              selections: [
                {
                  kind: "Scalar",
                  fieldName: "id",
                  arguments: null,
                },
                {
                  kind: "Scalar",
                  fieldName: "title",
                  arguments: null,
                },
              ],
            },
          ],
        },
        {
          kind: "Linked",
          fieldName: "pageInfo",
          arguments: null,
          concreteType: "PageInfo",
          selections: [
            {
              kind: "Scalar",
              fieldName: "endCursor",
              arguments: null,
            },
            {
              kind: "Scalar",
              fieldName: "hasNextPage",
              arguments: null,
            },
          ],
        },
      ],
    },
  ],
};
export default normalizationAst;
