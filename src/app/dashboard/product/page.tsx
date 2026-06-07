import { PageHeader } from "@/components/dashboard/page-header";
import { ProductForm } from "./product-form";

export const metadata = { title: "Product Profile" };

export default function ProductProfilePage() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Product Profile"
        description="Tell us about your product so we can position it for the right customers."
      />
      <ProductForm />
    </div>
  );
}
