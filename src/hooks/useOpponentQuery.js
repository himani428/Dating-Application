import { useInfiniteQuery } from '@tanstack/react-query';
import { PEOPLE } from '../data/people';

const PAGE = 3;

function fetchPage({ pageParam = 0 }) {
  const start = pageParam * PAGE;
  const end = start + PAGE;
  const slice = PEOPLE.slice(start, end);
  // mimic a network delay slightly
  return new Promise((res) => setTimeout(() => res(slice), 150));
}

export function useOpponentQuery() {
  return useInfiniteQuery({
    queryKey: ['opponents'],
    queryFn: fetchPage,
    initialPageParam: 0,
    getNextPageParam: (last, all) => (last.length < PAGE ? undefined : all.length),
  });
}
