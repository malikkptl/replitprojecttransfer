import { useState } from "react";
import { useCheckLoyaltyCard } from "@workspace/api-client-react";
import type { LoyaltyCard } from "@workspace/api-client-react";
import { Gift, BadgeCheck, Phone, User, CheckCircle, Star } from "lucide-react";

const TOTAL_STAMPS = 10;

function StampDot({ filled, index }: { filled: boolean; index: number }) {
  return (
    <div
      className={`
        relative w-10 h-10 md:w-12 md:h-12 rounded-full border-2 flex items-center justify-center transition-all duration-500
        ${filled
          ? "bg-[#b8860b] border-[#b8860b] shadow-[0_0_10px_rgba(184,134,11,0.5)]"
          : "bg-[#3b1f0f]/10 border-[#3b1f0f]/20"
        }
      `}
      style={{ transitionDelay: `${index * 40}ms` }}
    >
      {filled ? (
        <BadgeCheck className="w-5 h-5 text-white" />
      ) : (
        <span className="text-[10px] font-bold text-[#3b1f0f]/30">{index + 1}</span>
      )}
    </div>
  );
}

function CardDisplay({ card }: { card: LoyaltyCard }) {
  const stamps = card.stamps;
  const remaining = TOTAL_STAMPS - stamps;

  return (
    <div className="w-full max-w-lg mx-auto">
      {/* Card header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="font-serif text-xl text-[#3b1f0f] font-bold">{card.name}</p>
          <p className="text-xs text-[#5c3d2e]/55">{card.phone}</p>
        </div>
        <div className="text-right">
          {card.freeItemsEarned > 0 && (
            <div className="flex items-center gap-1.5 bg-[#b8860b]/15 text-[#b8860b] px-3 py-1 rounded-full text-xs font-bold border border-[#b8860b]/30 mb-1">
              <Gift className="w-3.5 h-3.5" />
              {card.freeItemsEarned} free item{card.freeItemsEarned > 1 ? "s" : ""} earned!
            </div>
          )}
          <p className="text-xs text-[#5c3d2e]/55">
            {stamps} / {TOTAL_STAMPS} stamps
          </p>
        </div>
      </div>

      {/* Stamp grid */}
      <div className="grid grid-cols-5 gap-2 md:gap-3 mb-5">
        {Array.from({ length: TOTAL_STAMPS }).map((_, i) => (
          <StampDot key={i} filled={i < stamps} index={i} />
        ))}
      </div>

      {/* Progress bar */}
      <div className="h-1.5 bg-[#3b1f0f]/10 rounded-full overflow-hidden mb-4">
        <div
          className="h-full bg-gradient-to-r from-[#b8860b] to-[#d4a017] rounded-full transition-all duration-700"
          style={{ width: `${(stamps / TOTAL_STAMPS) * 100}%` }}
        />
      </div>

      {stamps === 0 ? (
        <p className="text-center text-sm text-[#5c3d2e]/60 italic">
          Your card is ready! Collect a stamp with each order.
        </p>
      ) : remaining > 0 ? (
        <p className="text-center text-sm text-[#5c3d2e]/70 font-medium">
          {remaining} more stamp{remaining > 1 ? "s" : ""} until your free item 🎉
        </p>
      ) : (
        <div className="text-center bg-[#b8860b]/10 border border-[#b8860b]/30 rounded-xl p-3">
          <p className="text-[#b8860b] font-bold text-sm">
            🎁 You've earned a FREE item! Show this to the team at pickup.
          </p>
        </div>
      )}
    </div>
  );
}

export function LoyaltyCardChecker() {
  const [phone, setPhone] = useState("");
  const [name, setName]   = useState("");
  const [card, setCard]   = useState<LoyaltyCard | null>(null);
  const [step, setStep]   = useState<"phone" | "name" | "card">("phone");

  const { mutate, isPending, error } = useCheckLoyaltyCard({
    mutation: {
      onSuccess(data) {
        setCard(data);
        setStep("card");
      },
    },
  });

  const handlePhoneSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = phone.replace(/\D/g, "");
    if (cleaned.length < 10) return;
    if (!card) {
      setStep("name");
    }
  };

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = phone.replace(/\D/g, "");
    mutate({ data: { phone: cleaned, name: name || "Guest" } });
  };

  const reset = () => {
    setPhone(""); setName(""); setCard(null); setStep("phone");
  };

  return (
    <div className="bg-white rounded-2xl border border-[#5c3d2e]/12 shadow-sm p-7 md:p-9 w-full max-w-lg mx-auto">
      {step === "phone" && (
        <form onSubmit={handlePhoneSubmit} className="flex flex-col gap-4">
          <div className="flex items-center gap-2 mb-1">
            <Phone className="w-4 h-4 text-[#b8860b]" />
            <p className="text-sm font-semibold text-[#3b1f0f]">Enter your mobile number</p>
          </div>
          <input
            type="tel"
            value={phone}
            onChange={e => setPhone(e.target.value)}
            placeholder="07860XXXXXX"
            className="w-full border border-[#5c3d2e]/20 rounded-xl px-4 py-3 text-sm text-[#3b1f0f] placeholder:text-[#5c3d2e]/35 focus:outline-none focus:ring-2 focus:ring-[#b8860b]/40 bg-[#fdf8f0]"
            maxLength={14}
          />
          <button
            type="submit"
            disabled={phone.replace(/\D/g, "").length < 10}
            className="w-full bg-[#3b1f0f] hover:bg-[#5c3d2e] disabled:opacity-40 text-white font-semibold text-sm py-3 rounded-xl transition-colors"
          >
            Continue →
          </button>
        </form>
      )}

      {step === "name" && (
        <form onSubmit={handleLookup} className="flex flex-col gap-4">
          <div className="flex items-center gap-2 mb-1">
            <User className="w-4 h-4 text-[#b8860b]" />
            <p className="text-sm font-semibold text-[#3b1f0f]">What's your name?</p>
          </div>
          <p className="text-xs text-[#5c3d2e]/55 -mt-2">
            We'll create a new card for you if you're new here!
          </p>
          <input
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Your name"
            className="w-full border border-[#5c3d2e]/20 rounded-xl px-4 py-3 text-sm text-[#3b1f0f] placeholder:text-[#5c3d2e]/35 focus:outline-none focus:ring-2 focus:ring-[#b8860b]/40 bg-[#fdf8f0]"
          />
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setStep("phone")}
              className="flex-1 border border-[#5c3d2e]/20 text-[#5c3d2e] font-semibold text-sm py-3 rounded-xl transition-colors hover:bg-[#fdf8f0]"
            >
              Back
            </button>
            <button
              type="submit"
              disabled={isPending || name.trim().length === 0}
              className="flex-1 bg-[#3b1f0f] hover:bg-[#5c3d2e] disabled:opacity-40 text-white font-semibold text-sm py-3 rounded-xl transition-colors"
            >
              {isPending ? "Checking…" : "Check My Card"}
            </button>
          </div>
          {error && (
            <p className="text-red-500 text-xs text-center">Something went wrong. Please try again.</p>
          )}
        </form>
      )}

      {step === "card" && card && (
        <div>
          <div className="flex items-center gap-2 mb-5">
            <CheckCircle className="w-4 h-4 text-green-500" />
            <p className="text-sm font-semibold text-[#3b1f0f]">Your loyalty card</p>
          </div>
          <CardDisplay card={card} />
          <button
            onClick={reset}
            className="mt-6 w-full text-xs text-[#5c3d2e]/50 hover:text-[#5c3d2e] transition-colors underline underline-offset-2"
          >
            Check a different number
          </button>
        </div>
      )}
    </div>
  );
}
