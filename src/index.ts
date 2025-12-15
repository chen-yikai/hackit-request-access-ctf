import { Elysia, t } from "elysia";
import { cors } from "@elysiajs/cors";

// cors

const app = new Elysia()
  .use(cors())
  // .post(
  //   "/click/:count",
  //   ({ params: { count } }) => {
  //     if (count > 100000) {
  //       return "flag{awsome}";
  //     } else {
  //       return "Click to 100000";
  //     }
  //   },
  //   {
  //     params: t.Object({
  //       count: t.Number(),
  //     }),
  //   }
  // )
  .post(
    "/click",
    ({ body }) => {
      if (body.count >= 100000) {
        return "flag{awsome}";
      } else {
        return "Click to 100000";
      }
    },
    {
      body: t.Object({
        count: t.Number(),
      }),
    }
  )
  .listen(3000);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);
