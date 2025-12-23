const DEFAULT_PAGE_NUM = 1;
const DEFAULT_PAGE_LIMIT = 10;

function getPagination(query: any) {
  const page = Math.abs(query.page) || DEFAULT_PAGE_NUM;
  const limit = Math.abs(query.limit) || DEFAULT_PAGE_LIMIT;
  const skip = (page - 1) * limit;

  return {
    skip,
    limit,
  };
}

export { getPagination };
