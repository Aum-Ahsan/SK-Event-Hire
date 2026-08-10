import { ProductDetail } from "@/components/public/ProductDetail";

export default function ProductDetailRoute({ params }: { params: { slug: string } }) {
  return <ProductDetail slug={params.slug} />;
}
