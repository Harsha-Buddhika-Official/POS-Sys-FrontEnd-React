// import { centsToAmount } from "../../../lib/money";
import { saleApi } from "../api/saleApi";
// import type { CartLine, PaymentRequest } from "../types";
import type { CartLine } from "../types";
// import type { PaymentInput } from "./paymentService";
import { toPaymentRequests, type PaymentInput } from "./paymentService";


export const saleService = {
    printReceipt: (saleId: string) => saleApi.printReceipt(saleId),

    // checkout({ lines, payment }: { lines: CartLine[]; payment: PaymentInput }) {
    //     const payments: PaymentRequest[] = [];
    //     if (payment.cashCents > 0) {
    //         payments.push({ method: "CASH", amount: centsToAmount(payment.cashCents) });
    //     }
    //     if (payment.cardCents > 0) {
    //         payments.push({
    //             method: "CARD",
    //             amount: centsToAmount(payment.cardCents),
    //             referenceNo: payment.cardRef.trim() || undefined,
    //         });
    //     }

    //     return saleApi.create({
    //         items: lines.map((l) => ({ productId: l.product.id, quantity: l.quantity })),
    //         payments,
    //     });
    // },

    checkout: ({ lines, payment }: { lines: CartLine[]; payment: PaymentInput }) =>
        saleApi.create({
            items: lines.map((l) => ({ productId: l.product.id, quantity: l.quantity })),
            payments: toPaymentRequests(payment),
        }),
};