from typing import List
from frames import TariffFrame
from models import UserRequest

def evaluate_tariff(tariff: TariffFrame, user: UserRequest, all_tariffs: List[TariffFrame]) -> None:
    """
    Оценка тарифа от 0 до 100%
    Неподходящие тарифы получают отрицательную оценку
    """
    
    # Начинаем с 0
    tariff.rating = 0
    
    # Проверяем, подходит ли тариф ВООБЩЕ
    is_suitable = (tariff.price <= user.max_price and 
                   tariff.internet >= user.min_internet and 
                   tariff.minutes >= user.min_minutes)
    
    if is_suitable:
        # Тариф подходит - считаем оценку от 50 до 100%
        rating = 50.0  # Базовая оценка за то, что подходит
        
        # Бонус за дешевизну (до +40%)
        if user.max_price > 0:
            # Чем дешевле относительно бюджета, тем выше бонус
            price_ratio = tariff.price / user.max_price
            price_bonus = 40 * (1.0 - price_ratio)  # Если цена = 0% от бюджета -> +40%
            rating += price_bonus
        
        # Небольшой бонус за запас ресурсов (до +10%)
        bonus = 0
        if tariff.internet > user.min_internet:
            bonus += min((tariff.internet - user.min_internet) * 0.5, 5)
        if tariff.minutes > user.min_minutes:
            bonus += min((tariff.minutes - user.min_minutes) * 0.03, 5)
        rating += bonus
        
        # Ограничиваем от 50 до 100
        tariff.rating = min(max(round(rating, 1), 50), 100)
        
    else:
        # Тариф НЕ подходит - отрицательная оценка
        # Чем хуже тариф, тем больше отрицательное число
        
        penalty = 0
        
        # Штраф за превышение цены (самый важный)
        if tariff.price > user.max_price:
            # Каждый рубль сверх бюджета = -1 балл
            penalty += (tariff.price - user.max_price) * 1.0
        
        # Штраф за недостаток интернета
        if tariff.internet < user.min_internet:
            # Каждый недостающий ГБ = -10 баллов
            penalty += (user.min_internet - tariff.internet) * 10.0
        
        # Штраф за недостаток минут
        if tariff.minutes < user.min_minutes:
            # Каждая недостающая минута = -0.1 балла
            penalty += (user.min_minutes - tariff.minutes) * 0.1
        
        # Делаем оценку отрицательной
        tariff.rating = -penalty