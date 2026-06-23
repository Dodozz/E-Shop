"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { useMemo, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ButtonLink } from "@/components/ui/button-link";
import { OrderSummary } from "@/components/checkout/order-summary";
import { SelectField, TextareaField, TextField } from "@/components/ui/form-field";
import { useCart } from "@/hooks/use-cart";
import { checkoutSchema, type CheckoutFormValues } from "@/lib/validations/checkout";
import {
  calculateShippingCents,
  createOrderRecord,
  saveOrderRecord,
} from "@/services/orders";

export function CheckoutForm() {
  const router = useRouter();
  const { lines, itemCount, subtotalCents, clearCart, isHydrated } = useCart();
  const [formError, setFormError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      address: "",
      deliveryMethod: "local_delivery",
      paymentMethod: "simulated_card",
      notes: "",
    },
  });

  const deliveryMethod = useWatch({
    control,
    name: "deliveryMethod",
  });
  const shippingCents = useMemo(
    () => calculateShippingCents(deliveryMethod, subtotalCents),
    [deliveryMethod, subtotalCents],
  );
  const totalCents = subtotalCents + shippingCents;

  function onSubmit(values: CheckoutFormValues) {
    setFormError(null);

    if (lines.length === 0) {
      setFormError("Agrega productos al carrito antes de generar un pedido.");
      return;
    }

    const orderRecord = createOrderRecord(values, lines);
    saveOrderRecord(orderRecord);
    clearCart();
    router.push(`/checkout/confirmacion/${orderRecord.order.orderNumber}`);
  }

  if (!isHydrated) {
    return (
      <div className="rounded-lg border border-line bg-soft-ivory p-8 text-stone">
        Cargando checkout...
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="rounded-lg border border-line bg-soft-ivory p-8 text-center shadow-sm">
        <span className="mx-auto grid size-12 place-items-center rounded-md bg-mist text-moss">
          <ShoppingBag aria-hidden="true" className="size-6" strokeWidth={2} />
        </span>
        <h2 className="mt-5 text-2xl font-semibold text-charcoal">No hay productos</h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-stone">
          El checkout simulado necesita al menos un producto en el carrito.
        </p>
        <ButtonLink href="/catalogo" className="mt-6">
          Ver catalogo
        </ButtonLink>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_22rem] lg:items-start">
      <form
        className="rounded-lg border border-line bg-soft-ivory p-5 shadow-sm sm:p-6"
        onSubmit={handleSubmit(onSubmit)}
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField
            id="name"
            label="Nombre completo"
            autoComplete="name"
            error={errors.name?.message}
            {...register("name")}
          />
          <TextField
            id="email"
            label="Correo"
            type="email"
            autoComplete="email"
            error={errors.email?.message}
            {...register("email")}
          />
          <TextField
            id="phone"
            label="Telefono"
            autoComplete="tel"
            error={errors.phone?.message}
            {...register("phone")}
          />
          <SelectField
            id="deliveryMethod"
            label="Metodo de entrega"
            error={errors.deliveryMethod?.message}
            {...register("deliveryMethod")}
          >
            <option value="local_delivery">Envio local</option>
            <option value="store_pickup">Recoger en tienda</option>
          </SelectField>
          <SelectField
            id="paymentMethod"
            label="Metodo de pago"
            error={errors.paymentMethod?.message}
            {...register("paymentMethod")}
          >
            <option value="simulated_card">Tarjeta simulada</option>
            <option value="cash_on_delivery">Pago contra entrega</option>
          </SelectField>
          <TextField
            id="address"
            label="Direccion o referencia"
            autoComplete="street-address"
            error={errors.address?.message}
            {...register("address")}
          />
        </div>

        <div className="mt-5">
          <TextareaField
            id="notes"
            label="Notas"
            placeholder="Indicaciones de entrega, horarios o detalles utiles."
            error={errors.notes?.message}
            {...register("notes")}
          />
        </div>

        {formError ? (
          <div className="mt-5 rounded-md border border-clay/30 bg-clay/10 p-3 text-sm text-clay">
            {formError}
          </div>
        ) : null}

        <Button type="submit" className="mt-6 w-full" disabled={isSubmitting}>
          Generar pedido
          <ArrowRight aria-hidden="true" className="size-4" strokeWidth={2} />
        </Button>
      </form>

      <div className="lg:sticky lg:top-24">
        <OrderSummary
          itemCount={itemCount}
          subtotalCents={subtotalCents}
          shippingCents={shippingCents}
          totalCents={totalCents}
        />
      </div>
    </div>
  );
}
