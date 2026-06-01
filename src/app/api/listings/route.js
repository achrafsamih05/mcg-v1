import sql from "@/app/api/utils/sql";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type"); // 'supplier', 'warehouse', 'driver'
  const category = searchParams.get("category");
  const query = searchParams.get("query");

  try {
    let results = [];

    if (type === "supplier") {
      let sqlQuery = "SELECT * FROM suppliers WHERE 1=1";
      const params = [];
      if (category) {
        params.push(category);
        sqlQuery += ` AND category = $${params.length}`;
      }
      if (query) {
        params.push(`%${query}%`);
        sqlQuery += ` AND (company_name ILIKE $${params.length} OR description ILIKE $${params.length})`;
      }
      results = await sql(sqlQuery, params);
    } else if (type === "warehouse") {
      let sqlQuery = "SELECT * FROM warehouses WHERE 1=1";
      const params = [];
      if (query) {
        params.push(`%${query}%`);
        sqlQuery += ` AND (name ILIKE $${params.length} OR city ILIKE $${params.length})`;
      }
      results = await sql(sqlQuery, params);
    } else if (type === "driver") {
      let sqlQuery = "SELECT * FROM drivers WHERE 1=1";
      const params = [];
      if (query) {
        params.push(`%${query}%`);
        sqlQuery += ` AND (vehicle_type ILIKE $${params.length} OR city ILIKE $${params.length})`;
      }
      results = await sql(sqlQuery, params);
    } else {
      // Default: Return featured suppliers for home page
      results = await sql(
        "SELECT * FROM suppliers WHERE is_verified = true LIMIT 6",
      );
    }

    return Response.json(results);
  } catch (error) {
    console.error("Error fetching listings:", error);
    return Response.json(
      { error: "Failed to fetch listings" },
      { status: 500 },
    );
  }
}
