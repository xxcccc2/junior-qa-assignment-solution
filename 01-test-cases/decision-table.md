# Decision Table - Payment Flow

| Rule | Клиентская валидация | Требуется 3DS | Результат 3DS | Ответ шлюза | Итоговый статус заказа | Сообщение пользователю | Email чек |
|---|---|---|---|---|---|---|---|
| D1 | Pass | Нет | N/A | success | Paid | Оплата успешна | Да |
| D2 | Pass | Да | success | success | Paid | Оплата успешна | Да |
| D3 | Pass | Да | fail | declined | PaymentFailed | Оплата отклонена | Нет |
| D4 | Pass | Да | cancel | declined | PaymentFailed | Оплата не завершена | Нет |
| D5 | Pass | Нет/Да | N/A | declined | PaymentFailed | Банк отклонил платеж | Нет |
| D6 | Pass | Нет/Да | N/A | service error | PaymentError | Техническая ошибка платежа | Нет |
| D7 | Fail | N/A | N/A | Не отправляется | Created | Исправьте ошибки формы | Нет |
| D8 | Pass | Нет/Да | N/A | timeout | PaymentError | Временная ошибка сервиса | Нет |
