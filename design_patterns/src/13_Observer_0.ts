interface Product {
  name: string;
  price: number;
}

// Concrete Observer
class CartHeader {
  update(productsCount: number): void {
    console.log(`${productsCount} products in cart`);
  }
}
// Concrete Observer
class CheckoutSummary {
  refresh(products: Product[]): void {
    const total = products.reduce((total, product) => total + product.price, 0);
    console.log(`Checkout total is $${total}`);
  }
}
// Concrete Observer
class Analytics {
  productAddedToCart(product: Product): void {
    console.log(`${product.name} added to cart`);
  }
}

// Problem
// Multiple objects depend on another object's state, but directly notifying each of them creates tight coupling.
class Cart_Problem {
  private readonly products: Product[] = [];

  constructor(
    private readonly cartHeader: CartHeader,
    private readonly checkoutSummary: CheckoutSummary,
    private readonly analytics: Analytics,
  ) {}

  addProduct(product: Product): void {
    this.products.push(product);

    this.cartHeader.update(this.products.length);
    this.checkoutSummary.refresh(this.products);
    this.analytics.productAddedToCart(product);
  }
}

const cart_Problem = new Cart_Problem(
  new CartHeader(),
  new CheckoutSummary(),
  new Analytics(),
);

cart_Problem.addProduct({ name: "Audi S7", price: 50000 });

// Solution
// Introduce a subscription mechanism that allows dependent objects to automatically receive notifications without the subject knowing their concrete implementations.

interface CartEvent {
  product: Product;
  products: Product[];
}

// Observer Contract
type CartObserver = (event: CartEvent) => void;

// Subject
class Cart_Solution {
  private readonly products: Product[] = [];
  private readonly observers = new Set<CartObserver>();

  subscribe(observer: CartObserver): () => void {
    this.observers.add(observer);
    return () => {
      this.observers.delete(observer);
    };
  }

  addProduct(product: Product): void {
    this.products.push(product);

    for (const observer of this.observers) {
      observer({ product, products: this.products });
    }
  }
}

// Client
const cart_Solution = new Cart_Solution();

const cartHeader = new CartHeader();
const checkoutSummary = new CheckoutSummary();
const analytics = new Analytics();

cart_Solution.subscribe(({ products }) => cartHeader.update(products.length));
cart_Solution.subscribe(({ products }) => checkoutSummary.refresh(products));
cart_Solution.subscribe(({ product }) => analytics.productAddedToCart(product));

console.log("\n");
cart_Solution.addProduct({ name: "Audi S6", price: 40000 });
