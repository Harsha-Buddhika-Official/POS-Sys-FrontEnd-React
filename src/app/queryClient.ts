import { QueryClient } from "@tanstack/react-query";
import { authKeys } from "../features/auth/hooks/authKeys";
import { setUnauthorizedHandler } from "../lib/apiClient";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
      // background requests නිසා idle session එක alive වෙන්න බැහැ
      refetchOnWindowFocus: false,
      refetchOnReconnect: false,
    },
  },
});

setUnauthorizedHandler((message) => {
  queryClient.setQueryData(authKeys.notice, message);
  queryClient.setQueryData(authKeys.me, null);
  queryClient.removeQueries({
    predicate: (q) => q.queryKey[0] !== authKeys.all[0],
  });
});