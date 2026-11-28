import { Button } from "@/components/ui/button";
import { products } from "@/lib/products";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export default function ProductsPage() {
  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Products</h1>
          <p className="text-sm text-muted-foreground">
            {products.length} products in your store
          </p>
        </div>
        <Button>+ Add Product</Button>
      </div>
      <div className="grid grid-cols-3 gap-6 justify-items-center">
        {products.map((product, index) => {
          return (
            <div className="border flex w-full max-w-sm" key={index}>
              <Card className="w-full">
                <CardHeader>
                  <CardTitle>{product.name}</CardTitle>
                  <CardDescription>Stock </CardDescription>
                  <CardAction><Button> More Info</Button></CardAction>
                </CardHeader>
                <CardContent>
                  <p>{product.stock}</p>
                </CardContent>
              </Card>
            </div>
          )
        })}
      </div>
    </div>
  );
}