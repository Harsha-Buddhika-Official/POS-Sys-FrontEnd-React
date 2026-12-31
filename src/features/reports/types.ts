export interface DateRange {
  from: string;
  to: string;
}

export interface SalesSummary {
  saleCount: number;
  grossSales: number;
  discount: number;
  exchangeCount: number;
  returnsCredit: number;
  netSales: number;
  cashReceived: number;
  cardReceived: number;
  otherReceived: number;
  from: string;
  to: string;
  subtotal: number;
}

export interface DailySales {
  date: string;
  netSales: number;
  saleCount: number;
}

export interface TopProduct {
  productId: string;
  productName: string;
  unitsSold: number;
  netRevenue: number;
}

export interface Profit {
  netSales: number;
  costOfGoods: number;
  profit: number;
  marginPercent: number | null;
}

export interface LowStock {
  productId: string;
  name: string;
  sku: string;
  stockQuantity: number;
  minimumStock: number;
}