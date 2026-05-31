import connectDb from "@/lib/db";

import product from "@/models/product";

export async function GET(){
    await connectDb();
    const products = await product.find().lean();
    const serializedProducts = products.map((item) => ({
      ...item,
      id: item._id?.toString(),
    }));

    return Response.json(serializedProducts);
}
