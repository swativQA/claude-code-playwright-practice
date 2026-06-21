export interface Product {
  name:  string;
  price: number;
}

export interface TestData {
  baseUrl:  string;
  products: Record<string, Product>;
  promoCodes: {
    valid:      string;
    invalid:    string[];
    withSpaces: string;
  };
  countries: {
    validPartial: string;
    validFull:    string;
    nonExistent:  string;
  };
  search: {
    partialMatch:              string;
    partialMatchExpectedCount: number;
    fullMatch:                 string;
    noMatch:                   string;
    specialChars:              string;
    caseVariants:              string[];
  };
  quantities: {
    min:     number;
    default: number;
    max:     number;
  };
  discount: {
    promoPercent: number;
  };
}

export const testData: TestData = {
  baseUrl: 'https://rahulshettyacademy.com/seleniumPractise/#/',

  // Live catalogue prices (verified against rahulshettyacademy.com/seleniumPractise)
  products: {
    brocolli:    { name: 'Brocolli',    price: 120 },
    cauliflower: { name: 'Cauliflower', price: 60  },
    cucumber:    { name: 'Cucumber',    price: 48  },
    potato:      { name: 'Potato',      price: 22  },
    tomato:      { name: 'Tomato',      price: 16  },
    beetroot:    { name: 'Beetroot',    price: 32  },
    carrot:      { name: 'Carrot',      price: 56  },
    beans:       { name: 'Beans',       price: 82  },
    mushroom:    { name: 'Mushroom',    price: 75  },
    onion:       { name: 'Onion',       price: 16  },
    brinjal:     { name: 'Brinjal',     price: 35  },
    corn:        { name: 'Corn',        price: 75  },
    pumpkin:     { name: 'Pumpkin',     price: 48  },
    capsicum:    { name: 'Capsicum',    price: 60  },
    apple:       { name: 'Apple',       price: 72  },
  },

  promoCodes: {
    valid:      'rahulshettyacademy',
    invalid:    ['BADCODE99', 'RAHULSHETTYACADEMY', 'rahulshetty', ''],
    withSpaces: ' rahulshettyacademy ',
  },

  countries: {
    validPartial: 'Ind',
    validFull:    'India',
    nonExistent:  'Neverland',
  },

  search: {
    partialMatch:              'ca',
    partialMatchExpectedCount: 4,        // Cauliflower, Carrot, Capsicum, Cashews
    fullMatch:                 'Tomato',
    noMatch:                   'xyz123',
    specialChars:              '<script>alert(1)</script>',
    caseVariants:              ['TOM', 'tom', 'Tom'],
  },

  quantities: {
    min:     1,
    default: 1,
    max:     10,
  },

  discount: {
    promoPercent: 10,
  },
};
