import {
  Product,
  Order,
  OrderItem,
  User,
  Address,
  Payment,
  OrderStatusHistory,
  OrderStatus,
  ProductStatus,
  PaymentStatus,
  PaymentMethod,
  UserRole,
} from "@prisma/client";

export type ProductWithRelations = Product & {
  orderItems?: OrderItem[];
};

export type OrderWithRelations = Order & {
  user: User;
  address: Address;
  items: (OrderItem & {
    product: Product;
  })[];
  payments: Payment[];
  statusHistory: OrderStatusHistory[];
};

export type CartItem = {
  productId: string;
  product: Product;
  quantity: number;
};

export { OrderStatus, ProductStatus, PaymentStatus, PaymentMethod, UserRole };
