export interface TokenPrice {
  currency: string;
  date: string;
  price: number;
}

export interface Token {
  symbol: string;
  name: string;
  iconUrl: string;
  price?: number;
}

export interface SwapFormData {
  fromToken: string;
  toToken: string;
  fromAmount: string;
  toAmount: string;
}

export interface FormErrors {
  fromAmount?: string;
  toAmount?: string;
  general?: string;
}

