import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { authKeys } from "../../auth/hooks/authKeys";
import { userService } from "../services/userService";

export const userKeys = {
  all: ["users"] as const,
};

export function useUsers() {
  return useQuery({
    queryKey: userKeys.all,
    queryFn: userService.getAll,
  });
}

function useRefreshUsers() {
  const queryClient = useQueryClient();
  return () => {
    queryClient.invalidateQueries({ queryKey: userKeys.all });
    // admin තමන්ගේම නම වෙනස් කළොත් header එකත් අලුත් වෙන්න
    queryClient.invalidateQueries({ queryKey: authKeys.me });
  };
}

export function useCreateUser() {
  const refresh = useRefreshUsers();
  // gcTime: 0 → password එක mutation cache එකේ රැඳෙන්නේ නැහැ
  return useMutation({ mutationFn: userService.create, onSettled: refresh, gcTime: 0 });
}

export function useUpdateUser() {
  const refresh = useRefreshUsers();
  return useMutation({ mutationFn: userService.update, onSettled: refresh });
}

export function useSetUserActive() {
  const refresh = useRefreshUsers();
  return useMutation({ mutationFn: userService.setActive, onSettled: refresh });
}

export function useResetPassword() {
  return useMutation({ mutationFn: userService.resetPassword, gcTime: 0 });
}

export function useChangeMyPassword() {
  return useMutation({ mutationFn: userService.changeMyPassword, gcTime: 0 });
}