import { auth } from "@/lib/auth";
import { UserRole } from "@/types/role";

export const currentRole = async () => {
    const session = await auth();

    return session?.user?.role as UserRole;
};
