export interface StudentOrder {
  id: number;
  course_id: number;
  user_id: number;
  amount: string;
  currency: 'VND';
  payment_provider: string;
  status: 'PENDING' | 'PAID';
  created_at: string;
  test_mode: boolean;
}
export interface LocalPaymentResult {
  order_id: number;
  course_id: number;
  payment_id: number;
  enrollment_id: number;
  amount: string;
  currency: 'VND';
  status: 'PAID';
  test_mode: true;
}
export interface StudentPaymentProvider {
  code: 'LOCAL_TEST';
  label: string;
  test_mode: true;
}

function positive(value: unknown): value is number {
  return typeof value === 'number' && Number.isSafeInteger(value) && value > 0;
}
function amount(value: unknown): value is string {
  return (
    typeof value === 'string' && /^\d+(?:\.\d{1,2})?$/.test(value) && Number.isFinite(Number(value))
  );
}
export function isStudentOrder(value: unknown): value is StudentOrder {
  if (!value || typeof value !== 'object') return false;
  const order = value as StudentOrder;
  return (
    positive(order.id) &&
    positive(order.course_id) &&
    positive(order.user_id) &&
    amount(order.amount) &&
    order.currency === 'VND' &&
    ['PENDING', 'PAID'].includes(order.status) &&
    typeof order.payment_provider === 'string' &&
    typeof order.test_mode === 'boolean' &&
    typeof order.created_at === 'string' &&
    Number.isFinite(Date.parse(order.created_at))
  );
}
export function isLocalPaymentResult(value: unknown): value is LocalPaymentResult {
  if (!value || typeof value !== 'object') return false;
  const result = value as LocalPaymentResult;
  return (
    positive(result.order_id) &&
    positive(result.course_id) &&
    positive(result.payment_id) &&
    positive(result.enrollment_id) &&
    amount(result.amount) &&
    result.currency === 'VND' &&
    result.status === 'PAID' &&
    result.test_mode === true
  );
}
export function isPaymentProviderList(
  value: unknown,
): value is { providers: StudentPaymentProvider[] } {
  if (
    !value ||
    typeof value !== 'object' ||
    !Array.isArray((value as { providers: unknown }).providers)
  )
    return false;
  const providers = (value as { providers: StudentPaymentProvider[] }).providers;
  return (
    providers.length <= 1 &&
    providers.every(
      (p) => p && p.code === 'LOCAL_TEST' && p.test_mode === true && typeof p.label === 'string',
    )
  );
}
