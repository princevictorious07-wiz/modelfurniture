import { useEffect, useState } from 'react';
import { Check, CheckCircle2, Copy, MessageCircle, Minus, Plus, Trash2, X } from 'lucide-react';
import {
  DELIVERY_FEE,
  WHATSAPP_DISPLAY,
  WHATSAPP_E164,
  formatNaira,
  type CartItem,
} from '../data/catalog';
import { ProductImage } from './ProductImage';

interface CartDrawerProps {
  isOpen: boolean;
  cart: CartItem[];
  onClose: () => void;
  onChangeQuantity: (productId: number, delta: number) => void;
  onRemoveItem: (productId: number) => void;
  onClearCart: () => void;
  onCompleteOrder: () => void;
}

interface OrderReceipt {
  orderId: string;
  items: { name: string; quantity: number; lineTotal: number }[];
  subtotal: number;
  deliveryFee: number;
  grandTotal: number;
}

export function CartDrawer({
  isOpen,
  cart,
  onClose,
  onChangeQuantity,
  onRemoveItem,
  onClearCart,
  onCompleteOrder,
}: CartDrawerProps) {
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Reset receipt when new items are added while drawer is closed
  useEffect(() => {
    if (cart.length > 0 && receipt) {
      setReceipt(null);
    }
  }, [cart.length, receipt]);

  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const delivery = cart.length > 0 ? DELIVERY_FEE : 0;
  const grandTotal = subtotal + delivery;
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleCheckout = () => {
    if (cart.length === 0) return;
    const orderId = `PG-${Date.now().toString().slice(-6)}`;
    setReceipt({
      orderId,
      items: cart.map((item) => ({
        name: item.name,
        quantity: item.quantity,
        lineTotal: item.price * item.quantity,
      })),
      subtotal,
      deliveryFee: DELIVERY_FEE,
      grandTotal,
    });
    onCompleteOrder();
  };

  const buildOrderMessage = (rec: OrderReceipt) => {
    const lines = rec.items.map(
      (i) => `- ${i.name} (x${i.quantity}): ${formatNaira(i.lineTotal)}`
    );
    return [
      `Hello Prince Globe Furniture, I would like to confirm Order #${rec.orderId}:`,
      ...lines,
      `Subtotal: ${formatNaira(rec.subtotal)}`,
      `Delivery: ${formatNaira(rec.deliveryFee)}`,
      `Grand Total: ${formatNaira(rec.grandTotal)}`,
    ].join('\n');
  };

  const handleCopyReceipt = async () => {
    if (!receipt) return;
    try {
      await navigator.clipboard.writeText(buildOrderMessage(receipt));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping Cart">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/45 backdrop-blur-[2px] transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[#1A1816]/10 bg-[#FAF9F6] shadow-2xl">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#1A1816]/10 px-6 py-5">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#1A1816]">
              {receipt ? 'Order Confirmed' : 'Your Cart'}
            </h2>
            {!receipt && (
              <p className="text-xs text-[#5C5349] tabular-nums">
                {totalItems} {totalItems === 1 ? 'item' : 'items'} selected
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping cart"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#1A1816]/10 text-[#1A1816] transition-colors hover:bg-[#F2EFE9] focus-visible:outline-2 focus-visible:outline-[#8C4A27]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {receipt ? (
            <div className="space-y-6">
              <div className="rounded-lg border border-emerald-700/20 bg-emerald-50/80 p-5 text-[#1A1816]">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-semibold text-emerald-950">
                      Order #{receipt.orderId} Received
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-emerald-900/90">
                      Thank you for shopping with Prince Globe Furniture. Our sales representative will contact you shortly, or send this summary via WhatsApp ({WHATSAPP_DISPLAY}) for instant dispatch.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-lg border border-[#1A1816]/10 bg-white p-5">
                <p className="text-xs font-semibold tracking-wider text-[#6B6258] uppercase">
                  Order Summary
                </p>
                <ul className="mt-4 divide-y divide-[#1A1816]/8 text-sm">
                  {receipt.items.map((item) => (
                    <li key={item.name} className="flex justify-between gap-4 py-2.5">
                      <span className="text-[#1A1816]">
                        {item.name} <span className="text-[#6B6258]">× {item.quantity}</span>
                      </span>
                      <span className="font-medium text-[#1A1816] tabular-nums shrink-0">
                        {formatNaira(item.lineTotal)}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 space-y-2 border-t border-[#1A1816]/10 pt-4 text-sm">
                  <div className="flex justify-between text-[#5C5349]">
                    <span>Subtotal</span>
                    <span className="tabular-nums">{formatNaira(receipt.subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-[#5C5349]">
                    <span>Nationwide Delivery</span>
                    <span className="tabular-nums">{formatNaira(receipt.deliveryFee)}</span>
                  </div>
                  <div className="flex justify-between pt-1 text-base font-semibold text-[#1A1816]">
                    <span>Order Total</span>
                    <span className="tabular-nums">{formatNaira(receipt.grandTotal)}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <a
                  href={`https://wa.me/${WHATSAPP_E164}?text=${encodeURIComponent(
                    buildOrderMessage(receipt)
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[#8C4A27] px-5 py-3 text-sm font-semibold text-[#FAF9F6] transition-colors hover:bg-[#70391C]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Send Order on WhatsApp ({WHATSAPP_DISPLAY})
                </a>

                <button
                  type="button"
                  onClick={handleCopyReceipt}
                  className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-md border border-[#1A1816]/15 bg-white px-5 py-2.5 text-sm font-medium text-[#1A1816] transition-colors hover:bg-[#F2EFE9]"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                      Order Summary Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      Copy Order Summary
                    </>
                  )}
                </button>
              </div>
            </div>
          ) : cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <p className="font-display text-2xl font-medium text-[#1A1816]">
                Your cart is empty
              </p>
              <p className="mt-2 max-w-xs text-sm text-[#5C5349]">
                Explore our handcrafted living room, bedroom, dining, and office suites to begin your order.
              </p>
              <a
                href="#collection"
                onClick={onClose}
                className="mt-6 inline-flex min-h-[42px] items-center rounded-md bg-[#1A1816] px-5 py-2.5 text-sm font-medium text-[#FAF9F6] transition-colors hover:bg-[#8C4A27]"
              >
                Browse Furniture
              </a>
            </div>
          ) : (
            <ul className="divide-y divide-[#1A1816]/10">
              {cart.map((item) => (
                <li key={item.id} className="flex gap-4 py-5 first:pt-0">
                  <div className="h-20 w-24 shrink-0 overflow-hidden rounded-md border border-[#1A1816]/10 bg-[#F2EFE9]">
                    <ProductImage
                      src={item.image}
                      alt={item.name}
                      illustrationVariant={item.illustrationVariant}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-semibold leading-snug text-[#1A1816]">
                        {item.name}
                      </h3>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        aria-label={`Remove ${item.name} from cart`}
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded text-[#6B6258] transition-colors hover:bg-[#F2EFE9] hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-3">
                      <div className="inline-flex items-center rounded-md border border-[#1A1816]/15 bg-white">
                        <button
                          type="button"
                          onClick={() => onChangeQuantity(item.id, -1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="inline-flex h-8 w-8 items-center justify-center text-[#1A1816] transition-colors hover:bg-[#F2EFE9]"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-7 text-center text-xs font-semibold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onChangeQuantity(item.id, 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="inline-flex h-8 w-8 items-center justify-center text-[#1A1816] transition-colors hover:bg-[#F2EFE9]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <span className="text-sm font-semibold text-[#1A1816] tabular-nums">
                        {formatNaira(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer Totals */}
        {!receipt && (
          <div className="border-t border-[#1A1816]/10 bg-white px-6 py-5">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-[#5C5349]">
                <span>Subtotal</span>
                <span className="font-medium text-[#1A1816] tabular-nums">
                  {formatNaira(subtotal)}
                </span>
              </div>
              <div className="flex justify-between text-[#5C5349]">
                <span>Delivery Fee</span>
                <span className="font-medium text-[#1A1816] tabular-nums">
                  {formatNaira(delivery)}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#1A1816]/10 pt-3 text-base font-semibold text-[#1A1816]">
                <span>Total</span>
                <span className="tabular-nums">{formatNaira(grandTotal)}</span>
              </div>
            </div>

            <div className="mt-5 flex items-center gap-3">
              <button
                type="button"
                onClick={onClearCart}
                disabled={cart.length === 0}
                className="min-h-[44px] rounded-md border border-[#1A1816]/15 px-4 py-2.5 text-sm font-medium text-[#4A443E] transition-colors hover:bg-[#F2EFE9] disabled:cursor-not-allowed disabled:opacity-45 whitespace-nowrap"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={handleCheckout}
                disabled={cart.length === 0}
                className="min-h-[44px] flex-1 rounded-md bg-[#8C4A27] px-5 py-2.5 text-sm font-semibold text-[#FAF9F6] transition-colors hover:bg-[#70391C] disabled:cursor-not-allowed disabled:opacity-45 whitespace-nowrap"
              >
                Complete Order
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
