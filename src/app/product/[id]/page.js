import connectDb from "@/lib/db";
import product from "@/models/product";
import { notFound } from "next/navigation";
import ProductDetailClient from "./product-detail-client";

export const dynamic = "force-dynamic";
export const dynamicParams = true;

export async function generateMetadata(props) {
  const { params } = await props;
  const { id } = await params;
  await connectDb();
  const item = await product.findById(id).lean();
  if (!item) {
    return { title: "Product not found" };
  }

  return {
    title: `${item.title} - Ecommerce Academy`,
    description: item.description,
  };
}

export default async function ProductPage(props) {
  const { params } = await props;
  const { id } = await params;
  await connectDb();
  const item = await product.findById(id).lean();

  if (!item) {
    notFound();
  }

  const productData = JSON.parse(JSON.stringify(item));


  return <ProductDetailClient product={productData} />;
}


