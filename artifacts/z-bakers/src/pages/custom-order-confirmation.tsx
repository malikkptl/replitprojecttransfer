import { useGetCustomOrder } from "@workspace/api-client-react";
import { useParams, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Calendar, MapPin, MessageCircle } from "lucide-react";
import { format } from "date-fns";

export default function CustomOrderConfirmation() {
  const { id } = useParams();
  const { data: order, isLoading } = useGetCustomOrder(Number(id), { query: { enabled: !!id, queryKey: ['customOrder', id] } });

  if (isLoading) {
    return <div className="min-h-[60vh] flex items-center justify-center">Loading...</div>;
  }

  if (!order) {
    return <div className="min-h-[60vh] flex items-center justify-center">Order not found</div>;
  }

  const waMessage = encodeURIComponent(
    `Hello Z-Bakers! I just submitted a custom cake request #${order.id} for a ${order.size} ${order.flavor} cake. Requested pickup: ${order.pickupDate} at ${order.pickupTime}. Please confirm and share the estimated price.`
  );
  const waUrl = `https://wa.me/917860070444?text=${waMessage}`;

  return (
    <div className="container mx-auto px-4 py-16 max-w-3xl">
      <div className="bg-card rounded-2xl border border-border p-8 md:p-12 shadow-sm text-center mb-8">
        <div className="w-20 h-20 bg-secondary/20 text-secondary rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <h1 className="text-3xl md:text-4xl font-serif text-primary mb-4">Custom Request Received!</h1>
        <p className="text-lg text-muted-foreground mb-8">
          Thank you {order.customerName}. We've received your custom cake request #{order.id}. Our master bakers will review your design and confirm via WhatsApp shortly.
        </p>

        <div className="bg-muted/50 rounded-xl p-6 text-left mb-8 max-w-lg mx-auto border border-border">
          <h3 className="font-bold text-foreground mb-4 border-b border-border pb-2">Requested Pickup</h3>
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
                <p className="text-muted-foreground text-sm leading-relaxed">
                  167-D H Mustaq Solanki Street, Defence Colony,<br />
                  Galla Godown, Near UCO Bank, Jajmau,<br />
                  Kanpur, UP 208010
                </p>
                <a
                  href="https://maps.app.goo.gl/aLCCP8gubYj4rycK8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline text-sm font-medium mt-1 inline-block"
                >
                  Get Directions
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild variant="outline" size="lg">
            <Link href="/">Return to Home</Link>
          </Button>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-medium rounded-lg transition-colors"
            data-testid="button-whatsapp-custom-confirmation"
          >
            <MessageCircle className="w-5 h-5" />
            Chat on WhatsApp
          </a>
        </div>
      </div>
      
      <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
        <h3 className="font-bold text-lg mb-4">Cake Details</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8 text-sm">
          <div>
            <span className="text-muted-foreground block text-xs uppercase tracking-wider mb-1">Size & Servings</span>
            <span className="font-medium">{order.size}</span>
          </div>
          <div>
            <span className="text-muted-foreground block text-xs uppercase tracking-wider mb-1">Flavor</span>
            <span className="font-medium">{order.flavor}</span>
          </div>
          <div>
            <span className="text-muted-foreground block text-xs uppercase tracking-wider mb-1">Filling</span>
            <span className="font-medium">{order.filling}</span>
          </div>
          <div>
            <span className="text-muted-foreground block text-xs uppercase tracking-wider mb-1">Frosting</span>
            <span className="font-medium">{order.frosting}</span>
          </div>
          {order.decorationType && (
            <div className="sm:col-span-2">
              <span className="text-muted-foreground block text-xs uppercase tracking-wider mb-1">Decoration Style</span>
              <span className="font-medium">{order.decorationType}</span>
            </div>
          )}
        </div>
        <p className="text-sm text-muted-foreground mt-6 pt-4 border-t border-border">
          Our team will contact you at <strong>{order.customerPhone}</strong> or <strong>{order.customerEmail}</strong> to confirm pricing and finalize your order.
        </p>
      </div>
    </div>
  );
}
