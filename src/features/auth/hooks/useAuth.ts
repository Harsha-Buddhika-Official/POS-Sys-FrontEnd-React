import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { authService } from "../services/authService";
import { authKeys } from "./authKeys";

export function useCurrentUser() {
  return useQuery({
    queryKey: authKeys.me,
    queryFn: authService.getCurrentUser,
    staleTime: Infinity,
  });
}

/** "වෙන device එකක login වුණා" වගේ server message එක */
export function useSessionNotice() {
  return useQuery({
    queryKey: authKeys.notice,
    queryFn: (): string | null => null,
    enabled: false,
  }).data;
}

export function useLogin() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: authService.login,
    onSuccess: (user) => {
      queryClient.removeQueries({
        predicate: (q) => q.queryKey[0] !== authKeys.all[0],
      });
      queryClient.setQueryData(authKeys.notice, null);
      queryClient.setQueryData(authKeys.me, user);
    },
  });
}

export function useLogout() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: authService.logout,
    onSuccess: () => {
      queryClient.setQueryData(authKeys.me, null);
      queryClient.removeQueries({
        predicate: (q) => q.queryKey[0] !== authKeys.all[0],
      });
    },
  });
}