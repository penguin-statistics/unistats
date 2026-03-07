import { os } from "@orpc/server";

export const health = os.handler(() => {
  return { status: "ok" };
});

export const router = {
  health,
};

export type Router = typeof router;
