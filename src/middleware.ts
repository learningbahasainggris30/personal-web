import { defineMiddleware } from "astro:middleware";
import { getUser } from "./lib/auth";

export const onRequest = defineMiddleware(async (context, next) => {
  // Only protect /dashboard/* routes
  if (context.url.pathname.startsWith("/dashboard")) {
    const user = await getUser(context.cookies);

    if (!user) {
      return context.redirect("/login");
    }

    // Store user in locals for use in dashboard pages
    context.locals.user = user;
  }

  return next();
});
