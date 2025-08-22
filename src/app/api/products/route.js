import client from "@/app/lib/mongodb";

export async function GET() {
  await client.connect();
  try {
    const db = client.db(process.env.DB_NAME);
    const products = await db.collection("shoplite_products").find().toArray();
    return new Response(JSON.stringify(products));
  } catch (error) {
    return new Response("faild");
  }
}
