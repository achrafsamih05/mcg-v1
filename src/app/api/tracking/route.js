import sql from "@/app/api/utils/sql";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const requestId = searchParams.get("requestId");

  try {
    if (!requestId) {
      return Response.json(
        { error: "Request ID is required" },
        { status: 400 },
      );
    }

    const updates = await sql(
      "SELECT * FROM tracking_updates WHERE request_id = $1 ORDER BY created_at DESC",
      [requestId],
    );
    return Response.json(updates);
  } catch (error) {
    console.error("Error fetching tracking:", error);
    return Response.json(
      { error: "Failed to fetch tracking" },
      { status: 500 },
    );
  }
}
