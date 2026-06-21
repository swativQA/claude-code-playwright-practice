export interface OrderItem {
  name: string;
  qty:  number;
}

export interface OrderConfig {
  products:   OrderItem[];
  promoCode?: string;
  country:    string;
}

export class OrderBuilder {
  private readonly config: OrderConfig = {
    products: [],
    country:  'India',
  };

  withProduct(name: string, qty = 1): this {
    this.config.products.push({ name, qty });
    return this;
  }

  withPromoCode(code: string): this {
    this.config.promoCode = code;
    return this;
  }

  withCountry(country: string): this {
    this.config.country = country;
    return this;
  }

  build(): OrderConfig {
    if (this.config.products.length === 0) {
      throw new Error('OrderBuilder: at least one product is required');
    }
    return {
      products:  [...this.config.products],
      promoCode: this.config.promoCode,
      country:   this.config.country,
    };
  }
}
