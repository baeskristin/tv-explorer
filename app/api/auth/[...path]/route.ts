import { auth } from "@/lib/auth/server";

export const { GET, POST, DELETE } = auth.handler();
