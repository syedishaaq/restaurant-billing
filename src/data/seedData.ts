import type { MenuItem, Order, Expense, Employee, User, TableInfo } from '../types';

export const defaultUsers: User[] = [
  { id: '1', username: 'owner', password: 'owner123', role: 'owner', name: 'Abdul Rahim' },
  { id: '2', username: 'cashier', password: 'cashier123', role: 'cashier', name: 'Mohammed' },
  { id: '3', username: 'kitchen', password: 'kitchen123', role: 'kitchen', name: 'Chef Karim' },
];

export const defaultMenuItems: MenuItem[] = [
  // Starters
  { id: 'm1', name: 'Chicken 65', category: 'Starters', price: 180, image: '🍗', available: true, description: 'Crispy spiced chicken' },
  { id: 'm2', name: 'Gobi 65', category: 'Starters', price: 140, image: '🥦', available: true, description: 'Crispy cauliflower' },
  { id: 'm3', name: 'Paneer Tikka', category: 'Starters', price: 200, image: '🧀', available: true, description: 'Grilled cottage cheese' },
  { id: 'm4', name: 'Fish Fry', category: 'Starters', price: 220, image: '🐟', available: true, description: 'Crispy fried fish' },
  { id: 'm5', name: 'Mutton Cutlet', category: 'Starters', price: 250, image: '🥩', available: true, description: 'Spiced mutton cutlets' },
  
  // Main Course
  { id: 'm6', name: 'Chicken Curry', category: 'Main Course', price: 220, image: '🍛', available: true, description: 'Rich chicken curry' },
  { id: 'm7', name: 'Mutton Curry', category: 'Main Course', price: 320, image: '🍖', available: true, description: 'Tender mutton curry' },
  { id: 'm8', name: 'Fish Curry', category: 'Main Course', price: 260, image: '🐠', available: true, description: 'Spicy fish curry' },
  { id: 'm9', name: 'Paneer Butter Masala', category: 'Main Course', price: 200, image: '🧈', available: true, description: 'Creamy paneer curry' },
  { id: 'm10', name: 'Egg Curry', category: 'Main Course', price: 150, image: '🥚', available: true, description: 'Egg masala curry' },
  
  // Rice
  { id: 'm11', name: 'Chicken Biriyani', category: 'Rice', price: 250, image: '🍚', available: true, description: 'Signature chicken biriyani' },
  { id: 'm12', name: 'Mutton Biriyani', category: 'Rice', price: 350, image: '🍚', available: true, description: 'Premium mutton biriyani' },
  { id: 'm13', name: 'Egg Biriyani', category: 'Rice', price: 180, image: '🍳', available: true, description: 'Flavorful egg biriyani' },
  { id: 'm14', name: 'Veg Biriyani', category: 'Rice', price: 160, image: '🥗', available: true, description: 'Mixed vegetable biriyani' },
  { id: 'm15', name: 'Fried Rice', category: 'Rice', price: 180, image: '🍱', available: true, description: 'Chinese style fried rice' },
  { id: 'm16', name: 'Ghee Rice', category: 'Rice', price: 120, image: '✨', available: true, description: 'Aromatic ghee rice' },
  
  // Noodles
  { id: 'm17', name: 'Chicken Noodles', category: 'Noodles', price: 160, image: '🍜', available: true, description: 'Stir fried chicken noodles' },
  { id: 'm18', name: 'Egg Noodles', category: 'Noodles', price: 140, image: '🍝', available: true, description: 'Classic egg noodles' },
  { id: 'm19', name: 'Veg Noodles', category: 'Noodles', price: 130, image: '🥢', available: true, description: 'Vegetable hakka noodles' },
  
  // Shawarma
  { id: 'm20', name: 'Chicken Shawarma', category: 'Shawarma', price: 120, image: '🌯', available: true, description: 'Classic chicken shawarma' },
  { id: 'm21', name: 'Shawarma Plate', category: 'Shawarma', price: 200, image: '🍽️', available: true, description: 'Shawarma with fries & salad' },
  { id: 'm22', name: 'Double Shawarma', category: 'Shawarma', price: 180, image: '🌯', available: true, description: 'Extra loaded shawarma' },
  
  // Juice
  { id: 'm23', name: 'Fresh Lime Soda', category: 'Juice', price: 60, image: '🍋', available: true, description: 'Fresh lime with soda' },
  { id: 'm24', name: 'Mango Juice', category: 'Juice', price: 80, image: '🥭', available: true, description: 'Fresh mango juice' },
  { id: 'm25', name: 'Watermelon Juice', category: 'Juice', price: 70, image: '🍉', available: true, description: 'Fresh watermelon juice' },
  { id: 'm26', name: 'Buttermilk', category: 'Juice', price: 40, image: '🥛', available: true, description: 'Spiced buttermilk' },
  
  // Desserts
  { id: 'm27', name: 'Gulab Jamun', category: 'Desserts', price: 80, image: '🍩', available: true, description: 'Sweet milk dumplings' },
  { id: 'm28', name: 'Ice Cream', category: 'Desserts', price: 100, image: '🍨', available: true, description: 'Assorted ice cream' },
  { id: 'm29', name: 'Phirni', category: 'Desserts', price: 90, image: '🍮', available: true, description: 'Rice pudding dessert' },
];

const today = new Date().toISOString().split('T')[0];
const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

function randomDate(daysAgo: number): string {
  const d = new Date(Date.now() - Math.random() * daysAgo * 86400000);
  return d.toISOString().split('T')[0];
}

function randomTime(): string {
  const h = Math.floor(Math.random() * 14) + 8;
  const m = Math.floor(Math.random() * 60);
  return `${h.toString().padStart(2,'0')}:${m.toString().padStart(2,'0')}`;
}

export function generateSeedOrders(): Order[] {
  const orders: Order[] = [];
  const items = defaultMenuItems;
  const statuses: Order['status'][] = ['new', 'preparing', 'ready', 'delivered'];
  const payments: Order['paymentMethod'][] = ['cash', 'upi', 'card'];
  
  for (let i = 1; i <= 50; i++) {
    const numItems = Math.floor(Math.random() * 4) + 1;
    const orderItems: Order['items'] = [];
    const usedIds = new Set<string>();
    
    for (let j = 0; j < numItems; j++) {
      let item;
      do {
        item = items[Math.floor(Math.random() * items.length)];
      } while (usedIds.has(item.id));
      usedIds.add(item.id);
      
      const qty = Math.floor(Math.random() * 3) + 1;
      orderItems.push({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: qty,
      });
    }
    
    const subtotal = orderItems.reduce((s, it) => s + it.price * it.quantity, 0);
    const daysAgo = Math.floor(Math.random() * 30);
    const dateStr = randomDate(30);
    const timeStr = randomTime();
    const created = `${dateStr}T${timeStr}:00`;
    
    orders.push({
      id: `ord-${i.toString().padStart(4, '0')}`,
      orderNumber: 1000 + i,
      items: orderItems,
      subtotal,
      total: subtotal,
      status: i <= 5 ? statuses[Math.floor(Math.random() * 3)] : 'delivered',
      paymentMethod: payments[Math.floor(Math.random() * 3)],
      customerName: i % 3 === 0 ? `Customer ${i}` : undefined,
      customerPhone: i % 4 === 0 ? `98765${(43210 + i).toString()}` : undefined,
      tableNumber: Math.floor(Math.random() * 20) + 1,
      cashierName: 'Mohammed',
      createdAt: created,
      updatedAt: created,
    });
  }
  
  return orders;
}

export const defaultExpenses: Expense[] = [
  { id: 'e1', name: 'Fresh Vegetables', category: 'Vegetables', amount: 3500, date: today, notes: 'Daily vegetables purchase' },
  { id: 'e2', name: 'Chicken (10kg)', category: 'Chicken', amount: 4500, date: today, notes: 'Fresh chicken from supplier' },
  { id: 'e3', name: 'Fish (5kg)', category: 'Fish', amount: 2500, date: today, notes: 'Fresh fish' },
  { id: 'e4', name: 'Gas Cylinder', category: 'Gas', amount: 1200, date: yesterday, notes: 'Commercial cylinder' },
  { id: 'e5', name: 'Monthly Electricity', category: 'Electricity', amount: 8500, date: randomDate(5), notes: 'June electricity bill' },
  { id: 'e6', name: 'Shop Rent', category: 'Rent', amount: 25000, date: randomDate(3), notes: 'Monthly rent' },
  { id: 'e7', name: 'Chef Salary', category: 'Staff Salary', amount: 20000, date: randomDate(5), notes: 'Head chef salary' },
  { id: 'e8', name: 'Helper Salary', category: 'Staff Salary', amount: 12000, date: randomDate(5), notes: 'Kitchen helper' },
  { id: 'e9', name: 'Mutton (8kg)', category: 'Chicken', amount: 6000, date: yesterday, notes: 'Fresh mutton' },
  { id: 'e10', name: 'Rice (25kg)', category: 'Vegetables', amount: 1800, date: randomDate(2), notes: 'Basmati rice' },
  { id: 'e11', name: 'Spices & Masala', category: 'Vegetables', amount: 2200, date: randomDate(7), notes: 'Monthly spice stock' },
  { id: 'e12', name: 'Cooking Oil', category: 'Other', amount: 1500, date: randomDate(3), notes: 'Refined oil 15L' },
];

export const defaultEmployees: Employee[] = [
  { id: 'emp1', name: 'Abdul Rahim', role: 'Owner', salary: 0, contactNumber: '9876543210', joiningDate: '2020-01-01', status: 'active' },
  { id: 'emp2', name: 'Chef Karim', role: 'Head Chef', salary: 25000, contactNumber: '9876543211', joiningDate: '2020-03-15', status: 'active' },
  { id: 'emp3', name: 'Mohammed', role: 'Cashier', salary: 15000, contactNumber: '9876543212', joiningDate: '2021-06-01', status: 'active' },
  { id: 'emp4', name: 'Salman', role: 'Kitchen Helper', salary: 12000, contactNumber: '9876543213', joiningDate: '2022-01-10', status: 'active' },
  { id: 'emp5', name: 'Riyaz', role: 'Waiter', salary: 10000, contactNumber: '9876543214', joiningDate: '2022-08-20', status: 'active' },
  { id: 'emp6', name: 'Faisal', role: 'Delivery', salary: 10000, contactNumber: '9876543215', joiningDate: '2023-02-01', status: 'active' },
];

export function generateDefaultTables(): TableInfo[] {
  const tables: TableInfo[] = [];
  for (let i = 1; i <= 20; i++) {
    tables.push({
      id: i,
      number: i,
      status: i <= 3 ? 'occupied' : i === 5 ? 'reserved' : 'available',
      capacity: i <= 10 ? 4 : 6,
    });
  }
  return tables;
}
