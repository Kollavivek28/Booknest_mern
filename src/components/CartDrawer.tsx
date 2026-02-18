import { X, Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "@/context/CartContext";

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
}

export default function CartDrawer({ open, onClose }: CartDrawerProps) {
  const { items, removeFromCart, updateQuantity, totalPrice, clearCart } = useCart();

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50" onClick={onClose}>
      <div className="absolute inset-0 bg-foreground/40 backdrop-blur-sm" />
      <div
        className="absolute right-0 top-0 h-full w-full max-w-md animate-fade-in border-l bg-background shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b p-4">
            <h2 className="font-display text-xl font-bold text-foreground">Your Cart</h2>
            <button
              onClick={onClose}
              className="rounded-full p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {items.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center gap-2 text-muted-foreground">
              <p className="font-display text-lg">Your cart is empty</p>
              <p className="text-sm">Browse our collection to add books</p>
            </div>
          ) : (
            <>
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {items.map(({ book, quantity }) => (
                  <div key={book.id} className="flex gap-3 rounded-lg border bg-card p-3">
                    <img
                      src={book.cover}
                      alt={book.title}
                      className="h-20 w-14 rounded object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-display text-sm font-semibold text-foreground truncate">
                        {book.title}
                      </h4>
                      <p className="text-xs text-muted-foreground">{book.author}</p>
                      <p className="mt-1 font-display text-sm font-bold text-foreground">
                        ${(book.price * quantity).toFixed(2)}
                      </p>
                      <div className="mt-2 flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(book.id, quantity - 1)}
                          className="rounded bg-secondary p-1 text-secondary-foreground hover:bg-secondary/80"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="text-sm font-medium text-foreground w-6 text-center">{quantity}</span>
                        <button
                          onClick={() => updateQuantity(book.id, quantity + 1)}
                          className="rounded bg-secondary p-1 text-secondary-foreground hover:bg-secondary/80"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                        <button
                          onClick={() => removeFromCart(book.id)}
                          className="ml-auto rounded p-1 text-destructive hover:bg-destructive/10"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Total</span>
                  <span className="font-display text-2xl font-bold text-foreground">
                    ${totalPrice.toFixed(2)}
                  </span>
                </div>
                <button className="w-full rounded-lg bg-primary py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary/90">
                  Checkout
                </button>
                <button
                  onClick={clearCart}
                  className="w-full rounded-lg border py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted"
                >
                  Clear Cart
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
