"use client";

import { iso } from "@/__isograph/iso";
import {
  FragmentRenderer,
  useConnectionSpecPagination,
  useLazyReference,
  useResult,
} from "@isograph/react";
import { patchFetch } from "next/dist/server/app-render/entry-base";
import { useEffect } from "react";

export const PostCard = iso(`
  field Post.PostCard @component {
    id
    title
  }
`)(({ data }) => {
  return <div>{data.id}</div>;
});

export const PostListConnection = iso(`
  field Query.PostListConnection(
    $first: Int,
    $after: String
  ) {
    posts(
      first: $first,
      after: $after
    ) {
      pageInfo {
        hasNextPage
        endCursor
      }
      edges {
        node {
          PostCard
        }
      }
    }
  }
`)(function QueryPostListConnectionComponent({ data }) {
  return data.posts;
});

export const PostList = iso(`
  field Query.PostList @component {
    PostListConnection @loadable
  }
`)(function QueryPostListComponent({ data }) {
  // @ts-expect-error Need to fix nullable thing here
  const pagination = useConnectionSpecPagination(data.PostListConnection);

  console.log(pagination.results);

  return (
    <div>
      <button
        onClick={() => {
          if (pagination.kind === "Complete") {
            pagination.fetchMore(10);
          }
        }}
      >
        Load more
      </button>

      {pagination.results.map((result) => {
        if (!result?.node?.PostCard) {
          return <div>Erroneous post</div>;
        }

        return <result.node.PostCard />;
      })}
    </div>
  );
});

export const HomePage = iso(`
  field Query.HomePage @component {
    __typename
    PostList
  }
`)(({ data }) => {
  return (
    <div>
      <data.PostList />
    </div>
  );
});

export default function HomePageRoute() {
  const { fragmentReference } = useLazyReference(
    iso(`entrypoint Query.HomePage`),
    {
      /* query variables */
    }
  );

  return (
    <FragmentRenderer
      fragmentReference={fragmentReference}
      additionalProps={{}}
    />
  );
}
