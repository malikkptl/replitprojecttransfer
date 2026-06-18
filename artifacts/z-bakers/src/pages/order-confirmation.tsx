import { useGetOrder } from "@workspace/api-client-react";
import { useParams, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Calendar, MapPin, ArrowRight } from "lucide-react";
import { format } from "date-fns";

export default function OrderConfirmation() {
  const { id } = useParams();
  const { data: order, isLoading } = useGetOrder(Number(id), { query: { enabled: !!id, queryKey: ['order', id] } });

  if (isLoading) {
    return <div className="min-h-[60vh] flex items-center justify-center">Loading...</div>;
  }

  if (!order) {
    return <div className="min-h-[60vh] flex items-center justify-center">Order not found</div>;
  }

  return (
    <div className="container mx-auto px-4 py-16 max-w-3xl">
      <div className="bg-card rounded-2xl border border-border p-8 md:p-12 shadow-sm text-center mb-8">
        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <h1 className="text-3xl md:text-4xl font-serif text-primary mb-4">Thank You, {order.customerName}!</h1>
        <p className="text-lg text-muted-foreground mb-8">
          Your order #{order.id} has been received and is being prepared with care.
        </p>

        <div className="bg-muted/50 rounded-xl p-6 text-left mb-8 max-w-lg mx-auto border border-border">
          <h3 className="font-bold text-foreground mb-4 border-b border-border pb-2">Pickup Details</h3>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <Calendar className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-foreground">{format(new Date(order.pickupDate), 'EEEE, MMMM d, yyyy')}</p>
                <p className="text-muted-foreground">{order.pickupTime}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-foreground">Z-Bakers Artisan Bakery</p>
                <p className="text-muted-foreground">123 Bakery Lane, Sweet Town</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild variant="outline" size="lg">
            <Link href="/menu">Continue Shopping</Link>
          </Button>
        </div>
      </div>
      
      <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
        <h3 className="font-bold text-lg mb-4">Order Summary</h3>
        <ul className="divide-y divide-border mb-4">
          {order.items.map((item: any, i: number) => (
            <li key={i} className="py-3 flex justify-between">
              <div>
                <span className="font-medium">{item.quantity}x</span> {item.productName}
              </div>
              <div className="font-medium text-primary">${(item.price * item.quantity).toFixed(2)}</div>
            </li>
          ))}
        </ul>
        <div className="flex justify-between items-center pt-4 border-t border-border font-bold text-lg">
          <span>Total</span>
          <span className="text-primary">${order.total.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}
