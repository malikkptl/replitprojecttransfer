import { useState, useRef } from "react";
import { useLocation } from "wouter";
import { useCreateCustomOrder, useListPickupSlots, useRequestUploadUrl } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CheckCircle2, ChevronRight, ArrowLeft, Upload } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const SIZES = [
  { id: "6-inch", label: '6" Round (Serves 8-10)' },
  { id: "8-inch", label: '8" Round (Serves 14-20)' },
  { id: "10-inch", label: '10" Round (Serves 25-30)' },
  { id: "2-tier", label: '2-Tier (Serves 30-40)' },
  { id: "3-tier", label: '3-Tier (Serves 50-70)' },
];

const FLAVORS = [
  "Classic Vanilla Bean", "Rich Chocolate", "Red Velvet", 
  "Lemon Elderflower", "Earl Grey & Lavender", "Carrot Cake"
];

const FILLINGS = [
  "Vanilla Buttercream", "Chocolate Ganache", "Raspberry Preserve", 
  "Lemon Curd", "Cream Cheese", "Salted Caramel"
];

const FROSTINGS = [
  "Vanilla Swiss Meringue", "Chocolate Buttercream", 
  "Fondant Finish", "Naked / Semi-Naked"
];

const DECORATIONS = [
  "Minimalist Modern", "Fresh Floral", "Vintage Piped", 
  "Chocolate Drip", "Custom Themed"
];

export default function CustomCake() {
  const [step, setStep] = useState(1);
  const [_, setLocation] = useLocation();
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const createOrder = useCreateCustomOrder();
  const requestUpload = useRequestUploadUrl();
  const today = new Date().toISOString().split('T')[0];
  const { data: pickupSlots } = useListPickupSlots({ startDate: today });

  const availableDates = Array.from(new Set(pickupSlots?.filter(s => !s.isBlocked && s.currentOrders < s.maxOrders).map(s => s.date) || []));

  const [formData, setFormData] = useState({
    size: "",
    flavor: "",
    filling: "",
    frosting: "",
    decorationType: "",
    customDescription: "",
    inspirationImageUrl: "",
    customerName: "",
    customerEmail: "",
    customerPhone: "",
    pickupDate: "",
    pickupTime: "",
  });

  const [uploading, setUploading] = useState(false);

  const availableTimes = pickupSlots?.filter(s => s.date === formData.pickupDate && !s.isBlocked && s.currentOrders < s.maxOrders).map(s => s.time) || [];

  const handleNext = () => setStep(s => Math.min(s + 1, 5));
  const handleBack = () => setStep(s => Math.max(s - 1, 1));

  const updateForm = (key: string, value: string) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setUploading(true);
      const res = await requestUpload.mutateAsync({
        data: {
          name: file.name,
          size: file.size,
          contentType: file.type
        }
      });
      
      await fetch(res.uploadURL, {
        method: 'PUT',
        body: file,
        headers: { 'Content-Type': file.type }
      });

      updateForm('inspirationImageUrl', res.objectPath);
      toast({ title: "Image uploaded successfully" });
    } catch (err) {
      toast({ title: "Upload failed", variant: "destructive" });
    } finally {
      setUploading(false);
    }
  };

  const submitOrder = () => {
    createOrder.mutate({ data: formData }, {
      onSuccess: (order) => {
        setLocation(`/custom-order-confirmation/${order.id}`);
      },
      onError: (err: any) => {
        toast({ title: "Submission failed", description: err.message, variant: "destructive" });
      }
    });
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-3xl">
      <div className="mb-10 text-center">
        <h1 className="text-4xl font-serif text-primary mb-4">Design Your Custom Cake</h1>
        <p className="text-muted-foreground">Let's build your dream cake step by step.</p>
      </div>

      <div className="flex justify-between items-center mb-12 relative">
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-muted z-0"></div>
        <div className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-primary z-0 transition-all duration-300" style={{ width: `${((step - 1) / 4) * 100}%` }}></div>
        
        {[1, 2, 3, 4, 5].map(i => (
          <div key={i} className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors duration-300 border-2 ${
            step >= i ? 'bg-primary border-primary text-primary-foreground' : 'bg-background border-muted text-muted-foreground'
          }`}>
            {step > i ? <CheckCircle2 className="w-5 h-5" /> : i}
          </div>
        ))}
      </div>

      <div className="bg-card border border-border rounded-xl p-8 shadow-sm">
        {step === 1 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
            <h2 className="text-2xl font-serif mb-6">Size & Servings</h2>
            <RadioGroup value={formData.size} onValueChange={(val) => updateForm('size', val)} className="gap-4">
              {SIZES.map(size => (
                <div key={size.id} className="flex items-center space-x-3 border border-border p-4 rounded-lg cursor-pointer hover:bg-muted/50 transition-colors [&:has([data-state=checked])]:border-primary [&:has([data-state=checked])]:bg-primary/5">
                  <RadioGroupItem value={size.id} id={size.id} />
                  <Label htmlFor={size.id} className="flex-1 cursor-pointer font-medium text-base">{size.label}</Label>
                </div>
              ))}
            </RadioGroup>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
            <div>
              <h2 className="text-2xl font-serif mb-4">Choose a Flavor</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {FLAVORS.map(flavor => (
                  <div key={flavor} className={`border p-4 rounded-lg cursor-pointer transition-colors ${formData.flavor === flavor ? 'border-primary bg-primary/5 font-medium' : 'border-border hover:bg-muted/50'}`}
                    onClick={() => updateForm('flavor', flavor)}>
                    {flavor}
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h2 className="text-2xl font-serif mb-4">Choose a Filling</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {FILLINGS.map(filling => (
                  <div key={filling} className={`border p-4 rounded-lg cursor-pointer transition-colors ${formData.filling === filling ? 'border-primary bg-primary/5 font-medium' : 'border-border hover:bg-muted/50'}`}
                    onClick={() => updateForm('filling', filling)}>
                    {filling}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
            <div>
              <h2 className="text-2xl font-serif mb-4">Exterior Frosting</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {FROSTINGS.map(frosting => (
                  <div key={frosting} className={`border p-4 rounded-lg cursor-pointer transition-colors ${formData.frosting === frosting ? 'border-primary bg-primary/5 font-medium' : 'border-border hover:bg-muted/50'}`}
                    onClick={() => updateForm('frosting', frosting)}>
                    {frosting}
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h2 className="text-2xl font-serif mb-4">Decoration Style</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {DECORATIONS.map(dec => (
                  <div key={dec} className={`border p-4 rounded-lg cursor-pointer transition-colors ${formData.decorationType === dec ? 'border-primary bg-primary/5 font-medium' : 'border-border hover:bg-muted/50'}`}
                    onClick={() => updateForm('decorationType', dec)}>
                    {dec}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
            <h2 className="text-2xl font-serif mb-2">Design Details</h2>
            <p className="text-muted-foreground mb-6">Tell us about your vision. You can also upload an inspiration photo.</p>
            
            <div className="space-y-4">
              <div>
                <Label>Description & Theme</Label>
                <Textarea 
                  placeholder="E.g., Pastel pinks and gold accents, vintage piping, 'Happy Birthday Sarah' written on top..."
                  className="mt-2 min-h-[120px]"
                  value={formData.customDescription}
                  onChange={(e) => updateForm('customDescription', e.target.value)}
                />
              </div>

              <div>
                <Label>Inspiration Image (Optional)</Label>
                <div className="mt-2 border-2 border-dashed border-border rounded-lg p-8 text-center bg-muted/20">
                  <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleFileUpload} />
                  {formData.inspirationImageUrl ? (
                    <div className="flex flex-col items-center">
                      <div className="text-green-600 font-medium mb-2 flex items-center"><CheckCircle2 className="w-4 h-4 mr-2"/> Image Uploaded</div>
                      <Button variant="outline" size="sm" onClick={() => fileInputRef.current?.click()} disabled={uploading}>
                        Change Image
                      </Button>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center cursor-pointer" onClick={() => fileInputRef.current?.click()}>
                      <Upload className="w-8 h-8 text-muted-foreground mb-3" />
                      <p className="text-sm font-medium mb-1">Click to upload image</p>
                      <p className="text-xs text-muted-foreground">PNG, JPG up to 5MB</p>
                      {uploading && <p className="text-sm text-primary mt-2">Uploading...</p>}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 5 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
            <h2 className="text-2xl font-serif mb-6">Your Details & Pickup</h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Full Name</Label>
                <Input value={formData.customerName} onChange={e => updateForm('customerName', e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label>Email</Label>
                <Input type="email" value={formData.customerEmail} onChange={e => updateForm('customerEmail', e.target.value)} />
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label>Phone Number</Label>
                <Input value={formData.customerPhone} onChange={e => updateForm('customerPhone', e.target.value)} />
              </div>
              
              <div className="space-y-2">
                <Label>Pickup Date</Label>
                <Select value={formData.pickupDate} onValueChange={v => { updateForm('pickupDate', v); updateForm('pickupTime', ''); }}>
                  <SelectTrigger><SelectValue placeholder="Select Date" /></SelectTrigger>
                  <SelectContent>
                    {availableDates.map(d => <SelectItem key={d} value={d}>{new Date(d).toLocaleDateString()}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Pickup Time</Label>
                <Select value={formData.pickupTime} onValueChange={v => updateForm('pickupTime', v)} disabled={!formData.pickupDate}>
                  <SelectTrigger><SelectValue placeholder="Select Time" /></SelectTrigger>
                  <SelectContent>
                    {availableTimes.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        )}

        <div className="flex justify-between mt-10 pt-6 border-t border-border">
          <Button variant="outline" onClick={handleBack} disabled={step === 1} className="w-24">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back
          </Button>
          
          {step < 5 ? (
            <Button onClick={handleNext} className="w-32" disabled={
              (step === 1 && !formData.size) || 
              (step === 2 && (!formData.flavor || !formData.filling)) ||
              (step === 3 && (!formData.frosting || !formData.decorationType))
            }>
              Next <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          ) : (
            <Button onClick={submitOrder} className="w-40" disabled={
              createOrder.isPending || 
              !formData.customerName || !formData.customerEmail || !formData.customerPhone || 
              !formData.pickupDate || !formData.pickupTime
            }>
              {createOrder.isPending ? "Submitting..." : "Submit Request"}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
