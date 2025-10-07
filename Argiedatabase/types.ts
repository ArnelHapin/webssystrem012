export interface Order {
  id: number;
  created_at: string;
  status: string;
  payment_method: string;
}

export interface PieChartData {
  name: string;
  value: number;
  // FIX: Add index signature for recharts compatibility. Recharts dynamically
  // accesses properties and may add its own (e.g., 'percent').
  [key: string]: any;
}
