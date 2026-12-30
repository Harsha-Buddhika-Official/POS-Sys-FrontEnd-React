// import { centsToAmount } from "../../../lib/money";
import { saleApi } from "../api/saleApi";
// import type { CartLine, PaymentRequest } from "../types";
import type { CartLine } from "../types";
// import type { PaymentInput } from "./paymentService";
import { toPaymentRequests, type PaymentInput } from "./paymentService";


export const saleService = {
    printReceipt: (saleId: string) => saleApi.printReceipt(saleId),

    checkout: ({ lines, payment, customerId }: { lines: CartLine[]; payment: PaymentInput; customerId?: string }) =>
        saleApi.create({
            customerId,
            items: lines.map((l) => ({ productId: l.product.id, quantity: l.quantity })),
            payments: toPaymentRequests(payment),
        }),
};