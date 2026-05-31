import connectDb from "@/lib/db";
import product from "@/models/product";


export async function POST(request){
    const { query } = await request.json();
    await connectDb();

    const products = await product.find({
        title: { $regex: query || "", $options: "i" }
    }).lean();

    const serializedProducts = products.map((item) => ({
      ...item,
      id: item._id?.toString(),
    }));

    return Response.json({ products: serializedProducts });
}