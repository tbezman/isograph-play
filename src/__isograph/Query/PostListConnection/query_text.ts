export default 'query PostListConnection($first: Int, $after: String) {\
  posts____first___v_first____after___v_after: posts(first: $first, after: $after) {\
    edges {\
      node {\
        id,\
        title,\
      },\
    },\
    pageInfo {\
      endCursor,\
      hasNextPage,\
    },\
  },\
}';