import sql from "@/app/api/utils/sql";

export async function POST() {
  try {
    // Check if users already exist
    const userCount = await sql("SELECT count(*) FROM users");
    if (parseInt(userCount[0].count) > 0) {
      return Response.json({ message: "Database already seeded" });
    }

    // 1. Create Users
    const users = await sql`
      INSERT INTO users (email, name, role, phone) VALUES 
      ('admin@mcgglobal.com', 'System Admin', 'admin', '+212600000000'),
      ('supplier1@china.com', 'Zhengzhou Industrial', 'supplier', '+86123456789'),
      ('driver1@morocco.com', 'Ahmed Logistics', 'driver', '+212611111111'),
      ('warehouse1@casa.com', 'Casa Warehousing', 'warehouse_owner', '+212622222222')
      RETURNING id, role
    `;

    const admin = users.find((u) => u.role === "admin");
    const supplier = users.find((u) => u.role === "supplier");
    const driver = users.find((u) => u.role === "driver");
    const warehouseOwner = users.find((u) => u.role === "warehouse_owner");

    // 2. Create Suppliers
    await sql`
      INSERT INTO suppliers (user_id, company_name, category, country, city, description, rating, years_experience, is_verified) VALUES 
      (${supplier.id}, 'Zhengzhou Industrial', 'Industrial Machines', 'China', 'Zhengzhou', 'Leading manufacturer of industrial equipment and spare parts.', 4.8, 15, true),
      (${supplier.id}, 'Guangzhou Fashion Co.', 'Clothing', 'China', 'Guangzhou', 'High-quality textile and garment exporter.', 4.5, 8, true),
      (${supplier.id}, 'Shenzhen Tech Ltd', 'Electronics', 'China', 'Shenzhen', 'Specialized in consumer electronics and smart devices.', 4.9, 12, true)
    `;

    // 3. Create Drivers
    await sql`
      INSERT INTO drivers (user_id, vehicle_type, city, rating) VALUES 
      (${driver.id}, 'Truck', 'Casablanca', 4.7),
      (${driver.id}, 'Van', 'Tangier', 4.5)
    `;

    // 4. Create Warehouses
    await sql`
      INSERT INTO warehouses (user_id, name, city, space_size, price_per_month) VALUES 
      (${warehouseOwner.id}, 'Casablanca Port Storage', 'Casablanca', '5000 sqm', 12000),
      (${warehouseOwner.id}, 'Tangier Logistics Hub', 'Tangier', '2000 sqm', 8000)
    `;

    return Response.json({ message: "Database seeded successfully" });
  } catch (error) {
    console.error("Seeding error:", error);
    return Response.json({ error: "Failed to seed database" }, { status: 500 });
  }
}
