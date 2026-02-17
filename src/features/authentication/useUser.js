import { useQuery } from "@tanstack/react-query";
import { getCurrenctUser } from "../../services/apiAuth";

export function useUser() {
  const { data: user, isLoading } = useQuery({
    queryKey: ["user"],
    queryFn: getCurrenctUser,
  });
  return { user, isLoading, isAuthenticated: user?.role === "authenticated" };
}
