import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/servizi/$slug")({
  beforeLoad: ({ params }) => {
    throw redirect({
      to: "/$serviceslug",
      params: { serviceslug: params.slug },
      statusCode: 301,
    });
  },
});
