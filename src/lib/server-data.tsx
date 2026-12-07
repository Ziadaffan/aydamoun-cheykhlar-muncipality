import { dehydrate, HydrationBoundary, QueryClient, type DehydratedState, type QueryKey } from '@tanstack/react-query';
import type { ReactNode } from 'react';

/**
 * Public data a page loads on the server. `queryKey` must be the exact key of the client hook that shows it
 * (e.g. ['council-members'] for useGetCouncilMembers), and `load` must return what that hook's API route returns.
 */
export type ServerQuery = { queryKey: QueryKey; load: () => Promise<unknown> };

/**
 * Runs the queries on the server. A failed query is logged and left out, so the page still renders and its
 * hook fetches the data in the browser as before.
 */
export async function prefetchQueries(queries: ServerQuery[]): Promise<DehydratedState> {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });

  await Promise.all(
    queries.map(({ queryKey, load }) =>
      queryClient.prefetchQuery({
        queryKey,
        queryFn: async () => {
          try {
            // Same shape as the API's JSON (dates as strings), so server and browser render the same HTML.
            return JSON.parse(JSON.stringify((await load()) ?? null));
          } catch (error) {
            console.error(`Server prefetch of ${JSON.stringify(queryKey)} failed:`, error);
            throw error;
          }
        },
      })
    )
  );

  return dehydrate(queryClient);
}

/**
 * Loads a page's public data on the server and gives it to the page's React Query hooks, so the server HTML
 * holds the real content (for search engines and first paint) instead of a loading spinner.
 */
export default async function ServerData({ queries, children }: { queries: ServerQuery[]; children: ReactNode }) {
  return <HydrationBoundary state={await prefetchQueries(queries)}>{children}</HydrationBoundary>;
}
