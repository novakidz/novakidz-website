export function GET() {
  return Response.json({
    ok: true,
    app: "novakidz-platform-poc",
    purpose: "runtime-validation",
    data: "synthetic-only",
  });
}
