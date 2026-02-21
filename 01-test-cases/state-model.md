# State Model - Order Payment Status

## Состояния

- `Created`
- `PaymentPending`
- `Paid`
- `PaymentFailed`
- `PaymentError`

## Допустимые переходы

1. `Created -> PaymentPending`
   - Триггер: пользователь нажал "Оплатить", форма валидна.

2. `PaymentPending -> Paid`
   - Триггер: шлюз вернул success (с 3DS или без 3DS).

3. `PaymentPending -> PaymentFailed`
   - Триггер: declined или 3DS fail/cancel.

4. `PaymentPending -> PaymentError`
   - Триггер: техническая ошибка/timeout/некорректный callback.

## Запрещенные переходы

- `Created -> Paid` (без платежного процесса).
- `PaymentFailed -> Paid` по тому же платежному событию.
- Любые переходы из `Paid` в иные состояния при дублированном callback.
