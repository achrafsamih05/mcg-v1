import sql from "@/app/api/utils/sql";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get("userId");
  const role = searchParams.get("role");

  try {
    let results = [];
    if (role === "admin") {
      results = await sql(
        "SELECT ir.*, u.name as importer_name FROM import_requests ir JOIN users u ON ir.importer_id = u.id ORDER BY ir.created_at DESC",
      );
    } else if (userId) {
      results = await sql(
        "SELECT * FROM import_requests WHERE importer_id = $1 ORDER BY created_at DESC",
        [userId],
      );
    }
    return Response.json(results);
  } catch (error) {
    console.error("Error fetching requests:", error);
    return Response.json(
      { error: "Failed to fetch requests" },
      { status: 500 },
    );
  }
}

export async function POST(request) {
  try {
    const {
      importer_id,
      product_name,
      quantity,
      budget,
      description,
      image_url,
    } = await request.json();

    const result = await sql`
      INSERT INTO import_requests (importer_id, product_name, quantity, budget, description, image_url)
      VALUES (${importer_id}, ${product_name}, ${quantity}, ${budget}, ${description}, ${image_url})
      RETURNING *
    `;

    // Also create initial tracking status
    await sql`
      INSERT INTO tracking_updates (request_id, status, update_message)
      VALUES (${result[0].id}, 'Request Received', 'Your import request has been received and is being reviewed by our team.')
    `;

    return Response.json(result[0]);
  } catch (error) {
    console.error("Error creating request:", error);
    return Response.json(
      { error: "Failed to create request" },
      { status: 500 },
    );
  }
}

export async function PUT(request) {
  try {
    const { id, status, update_message } = await request.json();

    const result = await sql`
      UPDATE import_requests 
      SET status = ${status}
      WHERE id = ${id}
      RETURNING *
    `;

    if (update_message) {
      await sql`
        INSERT INTO tracking_updates (request_id, status, update_message)
        VALUES (${id}, ${status}, ${update_message})
      `;
    }

    return Response.json(result[0]);
  } catch (error) {
    console.error("Error updating request:", error);
    return Response.json(
      { error: "Failed to update request" },
      { status: 500 },
    );
  }
}
