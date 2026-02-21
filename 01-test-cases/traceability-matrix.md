# Traceability Matrix

## Требования из ТЗ

- `R1`: Выполняется клиентская валидация.
- `R2`: Данные отправляются в платежный шлюз.
- `R3`: Возможен редирект на 3-D Secure.
- `R4`: Шлюз возвращает один из исходов: success / declined / error.
- `R5`: Приложение обновляет статус заказа.
- `R6`: Пользователю отображается результат оплаты.
- `R7`: Чек на email отправляется только при успешной оплате.

## Матрица покрытия

| Requirement | Покрытие тестами |
|---|---|
| R1 | PAY-VAL-001, PAY-VAL-002, PAY-VAL-003, PAY-VAL-004, PAY-VAL-005, PAY-VAL-006, PAY-BVA-001, PAY-BVA-004, PAY-BVA-005, PAY-BVA-007 |
| R2 | PAY-POS-001, PAY-POS-002, PAY-INT-001, PAY-INT-002, PAY-INT-003 |
| R3 | PAY-POS-002, PAY-NEG-003, PAY-NEG-004, PAY-INT-006 |
| R4 | PAY-POS-001, PAY-NEG-001, PAY-NEG-002, PAY-NEG-003, PAY-NEG-004, PAY-INT-002 |
| R5 | PAY-POS-001, PAY-NEG-001, PAY-NEG-002, PAY-INT-004, PAY-INT-006 |
| R6 | PAY-POS-001, PAY-NEG-001, PAY-NEG-002, PAY-NEG-003, PAY-NEG-004, PAY-NEG-005 |
| R7 | PAY-POS-003, PAY-INT-007, PAY-INT-008 |
