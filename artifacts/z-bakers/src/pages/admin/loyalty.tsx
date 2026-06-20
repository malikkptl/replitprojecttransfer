import { useState } from "react";
import { useCheckLoyaltyCard, useAddLoyaltyStamp } from "@workspace/api-client-react";
import type { LoyaltyCard } from "@workspace/api-client-react";
import { BadgeCheck, Gift, Phone, Search, Plus } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

const TOTAL_STAMPS = 10;

function StampGrid({ stamps }: { stamps: number }) {
  return (
    <div className="grid grid-cols-5 gap-2 my-4">
      {Array.from({ length: TOTAL_STAMPS }).map((_, i) => (
        <div
          key={i}
          className={`w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all
            ${i < stamps ? "bg-[#b8860b] border-[#b8860b]" : "bg-muted border-border"}`}
        >
          {i < stamps ? (
            <BadgeCheck className="w-5 h-5 text-white" />
          ) : (
            <span className="text-[10px] font-bold text-muted-foreground">{i + 1}</span>
          )}
        </div>
      ))}
    </div>
  );
}

export default function AdminLoyalty() {
  const { toast } = useToast();
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [card, setCard] = useState<LoyaltyCard | null>(null);
  const [step, setStep] = useState<"search" | "result">("search");

  const checkCard = useCheckLoyaltyCard({
    mutation: {
      onSuccess(data) {
        setCard(data);
        setStep("result");
      },
      onError() {
        toast({ title: "Failed to look up card", variant: "destructive" });
      },
    },
  });

  const addStamp = useAddLoyaltyStamp({
    mutation: {
      onSuccess(data) {
        setCard(data);
        toast({
          title: "Stamp added!",
          description: `${data.name} now has ${data.stamps} stamp${data.stamps !== 1 ? "s" : ""}.`,
        });
      },
      onError() {
        toast({ title: "Failed to add stamp", variant: "destructive" });
      },
    },
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = phone.replace(/\D/g, "");
    checkCard.mutate({ data: { phone: cleaned, name: name || "Customer" } });
  };

  const handleAddStamp = () => {
    if (!card) return;
    addStamp.mutate({ phone: card.phone });
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Loyalty Stamps</h1>
        <p className="text-muted-foreground mt-1">
          Look up a customer's card and add a stamp after each order.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Search panel */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Phone className="w-5 h-5" /> Find Customer
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSearch} className="flex flex-col gap-4">
              <div>
                <label className="block text-sm font-semibold mb-1.5">
                  Mobile Number
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="07860XXXXXX"
                  className="w-full border border-border rounded-lg px-3 py-2.5 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary/30"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1.5">
                  Name (for new customers)
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Customer name"
                  className="w-full border border-border rounded-lg px-3 py-2.5 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
              </div>
              <button
                type="submit"
                disabled={checkCard.isPending || phone.replace(/\D/g, "").length < 10}
                className="flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 disabled:opacity-50 text-primary-foreground font-semibold py-2.5 rounded-lg transition-colors"
              >
                <Search className="w-4 h-4" />
                {checkCard.isPending ? "Searching…" : "Look Up Card"}
              </button>
            </form>
          </CardContent>
        </Card>

        {/* Card display */}
        {step === "result" && card && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Gift className="w-5 h-5" /> {card.name}'s Card
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>{card.phone}</span>
                <span className="font-semibold text-foreground">
                  {card.stamps} / {TOTAL_STAMPS} stamps
                </span>
              </div>

              <StampGrid stamps={card.stamps} />

              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#b8860b] rounded-full transition-all"
                  style={{ width: `${(card.stamps / TOTAL_STAMPS) * 100}%` }}
                />
              </div>

              {card.freeItemsEarned > 0 && (
                <div className="bg-amber-50 border border-amber-200 text-amber-800 text-sm rounded-lg p-3 text-center font-medium">
                  🎁 {card.freeItemsEarned} free item{card.freeItemsEarned > 1 ? "s" : ""} earned — remind customer at pickup!
                </div>
              )}

              <button
                onClick={handleAddStamp}
                disabled={addStamp.isPending}
                className="w-full flex items-center justify-center gap-2 bg-[#b8860b] hover:bg-[#a07800] disabled:opacity-50 text-white font-semibold py-3 rounded-lg transition-colors"
              >
                <Plus className="w-4 h-4" />
                {addStamp.isPending ? "Adding…" : "Add Stamp"}
              </button>

              <button
                onClick={() => { setStep("search"); setCard(null); setPhone(""); setName(""); }}
                className="w-full text-sm text-muted-foreground hover:text-foreground transition-colors underline underline-offset-2"
              >
                Search another customer
              </button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
