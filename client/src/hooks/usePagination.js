import { useState } from "react";

// Splits a list into pages. The page goes back to 1 when resetKey (search, filters, sort) changes.
export default function usePagination(items, pageSize, resetKey = "", initialPage = 1) {
  const [state, setState] = useState({ page: initialPage, key: resetKey });
  if (state.key !== resetKey) setState({ page: 1, key: resetKey });

  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
  const page = Math.min(Math.max(1, state.page), totalPages);
  const pageItems = items.slice((page - 1) * pageSize, page * pageSize);

  const setPage = (next) => {
    setState({ page: next, key: resetKey });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return {
    pageItems,
    totalPages,
    pagerProps: { page, totalPages, totalCount: items.length, pageSize, onChange: setPage },
  };
}