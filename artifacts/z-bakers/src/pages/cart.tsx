import { useCart } from "@/hooks/use-cart";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { useCreateOrder, useListPickupSlots } from "@workspace/api-client-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Minus, Plus, Trash2, ArrowLeft } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Separator } from "@/components/ui/separator";

const checkoutSchema = z.object({
  customerName: z.string().min(2, "Name is required"),
  customerEmail: z.string().email("Invalid email"),
  customerPhone: z.string().min(10, "Valid phone number required"),
  pickupDate: z.string().min(1, "Select a pickup date"),
  pickupTime: z.string().min(1, "Select a pickup time"),
  notes: z.string().optional(),
});

export default function Cart() {
  const { items, updateQuantity, removeItem, total, clearCart } = useCart();
  const [_, setLocation] = useLocation();
  const { toast } = useToast();
  
  const createOrder = useCreateOrder();
  
  const today = new Date().toISOString().split('T')[0];
  const { data: pickupSlots } = useListPickupSlots({ startDate: today });

  const form = useForm<z.infer<typeof checkoutSchema>>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      customerName: "",
      customerEmail: "",
      customerPhone: "",
      pickupDate: "",
      pickupTime: "",
      notes: "",
    },
  });

  const availableDates = Array.from(new Set(pickupSlots?.filter(s => !s.isBlocked && s.currentOrders < s.maxOrders).map(s => s.date) || []));
  
  const selectedDate = form.watch("pickupDate");
  const availableTimes = pickupSlots?.filter(s => s.date === selectedDate && !s.isBlocked && s.currentOrders < s.maxOrders).map(s => s.time) || [];

  const onSubmit = (data: z.infer<typeof checkoutSchema>) => {
    if (items.length === 0) {
      toast({ title: "Cart is empty", variant: "destructive" });
      return;
    }

    createOrder.mutate({
      data: {
        ...data,
        items: items.map(i => ({
          productId: i.productId,
          quantity: i.quantity,
          price: i.price
        }))
      }
    }, {
      onSuccess: (order) => {
        clearCart();
        setLocation(`/order-confirmation/${order.id}`);
      },
      onError: (err: any) => {
        toast({ title: "Checkout failed", description: err.message || "An error occurred", variant: "destructive" });
      }
    });
  };

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-24 text-center max-w-md">
        <h1 className="text-3xl font-serif text-primary mb-6">Your Cart is Empty</h1>
        <p className="text-muted-foreground mb-8">Looks like you haven't added anything to your cart yet.</p>
        <Button asChild size="lg" className="w-full">
          <Link href="/menu">Browse Menu</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <Link href="/menu" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Menu
      </Link>
      
      <h1 className="text-4xl font-serif text-primary mb-10">Checkout</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-7">
          <h2 className="text-xl font-serif font-bold mb-6 text-foreground">Order Details</h2>
          <div className="bg-card rounded-lg border border-border overflow-hidden">
            <ul className="divide-y divide-border">
              {items.map((item) => (
                <li key={item.productId} className="p-6 flex flex-col sm:flex-row gap-6 items-center">
                  <div className="w-20 h-20 bg-muted rounded-md overflow-hidden flex-shrink-0">
                    {item.imageUrl ? (
                      <img src={item.imageUrl} alt={item.productName} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full bg-muted flex items-center justify-center text-muted-foreground/30">IMG</div>
                    )}
                  </div>
                  <div className="flex-1 text-center sm:text-left">
                    <h3 className="font-bold text-foreground mb-1">{item.productName}</h3>
                    <p className="text-primary font-medium">${item.price.toFixed(2)}</p>
                  </div>
                  <div className="flex items-center gap-4 bg-muted/50 rounded-full p-1 border border-border">
                    <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full" onClick={() => updateQuantity(item.productId, item.quantity - 1)}>
                      <Minus className="w-3 h-3" />
                    </Button>
                    <span className="w-4 text-center text-sm font-medium">{item.quantity}</span>
                    <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full" onClick={() => updateQuantity(item.productId, item.quantity + 1)}>
                      <Plus className="w-3 h-3" />
                    </Button>
                  </div>
                  <div className="text-right sm:w-20 font-bold text-foreground">
                    ${(item.price * item.quantity).toFixed(2)}
                  </div>
                  <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive transition-colors" onClick={() => removeItem(item.productId)}>
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </li>
              ))}
            </ul>
            <div className="p-6 bg-muted/30 border-t border-border flex justify-between items-center">
              <span className="font-serif text-xl">Subtotal</span>
              <span className="font-bold text-2xl text-primary">${total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="bg-card rounded-lg border border-border p-6 sm:p-8 sticky top-24">
            <h2 className="text-xl font-serif font-bold mb-6 text-foreground">Pickup Information</h2>
            
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                <FormField
                  control={form.control}
                  name="customerName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Name</FormLabel>
                      <FormControl>
                        <Input placeholder="John Doe" {...field} className="bg-background" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <FormField
                    control={form.control}
                    name="customerEmail"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <Input type="email" placeholder="john@example.com" {...field} className="bg-background" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="customerPhone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phone</FormLabel>
                        <FormControl>
                          <Input placeholder="(555) 123-4567" {...field} className="bg-background" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <FormField
                    control={form.control}
                    name="pickupDate"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Pickup Date</FormLabel>
                        <Select onValueChange={(val) => { field.onChange(val); form.setValue("pickupTime", ""); }} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="bg-background">
                              <SelectValue placeholder="Select date" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {availableDates.map(date => (
                              <SelectItem key={date} value={date}>{new Date(date).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="pickupTime"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Pickup Time</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value} disabled={!selectedDate}>
                          <FormControl>
                            <SelectTrigger className="bg-background">
                              <SelectValue placeholder="Select time" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {availableTimes.map(time => (
                              <SelectItem key={time} value={time}>{time}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="notes"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Order Notes (Optional)</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Any special instructions for the bakery..." 
                          className="resize-none bg-background min-h-[100px]" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Separator className="my-6" />
                
                <Button type="submit" size="lg" className="w-full text-lg h-14" disabled={createOrder.isPending}>
                  {createOrder.isPending ? "Processing..." : `Place Order - $${total.toFixed(2)}`}
                </Button>
              </form>
            </Form>
          </div>
        </div>
      </div>
    </div>
  );
}
