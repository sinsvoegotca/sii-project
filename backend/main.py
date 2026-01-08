from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from frames import TariffFrame
from rules import evaluate_tariff
from models import UserRequest

app = FastAPI()

# ------------------------
# CORS
# ------------------------
origins = ["http://localhost:3000"]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ------------------------
# Тарифы (15 штук)
# ------------------------
tariffs = [
    TariffFrame("Эконом", 500, 10, 300, 50),
    TariffFrame("Стандарт", 800, 30, 600, 100),
    TariffFrame("Премиум", 1200, 100, 2000, 500),
    TariffFrame("Мини", 300, 5, 100, 20),
    TariffFrame("Для студентов", 400, 15, 200, 50),
    TariffFrame("Семейный", 1500, 150, 3000, 1000),
    TariffFrame("Рабочий", 1000, 50, 1000, 200),
    TariffFrame("Онлайн+", 900, 70, 800, 150),
    TariffFrame("VIP", 2000, 200, 5000, 2000),
    TariffFrame("Базовый", 400, 5, 200, 30),
    TariffFrame("Продвинутый", 1300, 120, 2500, 600),
    TariffFrame("Интернет+", 1100, 150, 700, 100),
    TariffFrame("Мега", 1800, 300, 4000, 1500),
    TariffFrame("Лайт", 350, 8, 150, 25),
    TariffFrame("Комфорт", 950, 40, 900, 120),
]

@app.post("/decision")
def make_decision(user: UserRequest):
    # Сбрасываем рейтинги
    for tariff in tariffs:
        tariff.rating = 0
    
    # Оцениваем все тарифы
    for tariff in tariffs:
        evaluate_tariff(tariff, user, tariffs)
    
    # ФИЛЬТРУЕМ: сначала ищем подходящие тарифы (рейтинг > 0)
    suitable_tariffs = [t for t in tariffs if t.rating > 0]
    
    if suitable_tariffs:
        # Есть подходящие тарифы - показываем лучшие из них
        top3 = sorted(suitable_tariffs, key=lambda t: t.rating, reverse=True)[:3]
    else:
        # НЕТ подходящих тарифов - показываем 3 наименее неподходящих
        # (с наименьшим отрицательным рейтингом, т.е. наименее плохих)
        top3 = sorted(tariffs, key=lambda t: t.rating, reverse=True)[:3]
    
    # Но лучше показать сообщение, что подходящих тарифов нет
    # и вернуть пустой список или только "наименее плохие"
    
    return [
        {
            "name": t.name,
            "price": t.price,
            "internet": t.internet,
            "minutes": t.minutes,
            "sms": getattr(t, "sms", 0),
            "rating": round(t.rating, 1),
            "is_suitable": t.rating > 0  # Показываем, подходит ли тариф
        }
        for t in top3
    ]
    # Сбрасываем рейтинги перед оценкой
    for tariff in tariffs:
        tariff.rating = 0
    
    # Оцениваем все тарифы
    for tariff in tariffs:
        evaluate_tariff(tariff, user, tariffs)
    
    # Фильтруем тарифы, которые полностью подходят (все требования выполнены)
    suitable_tariffs = [
        t for t in tariffs 
        if t.price <= user.max_price 
        and t.internet >= user.min_internet 
        and t.minutes >= user.min_minutes
    ]
    
    # Если есть подходящие тарифы, выбираем из них топ-3
    if suitable_tariffs:
        top3 = sorted(suitable_tariffs, key=lambda t: t.rating, reverse=True)[:3]
    else:
        # Иначе выбираем лучшие из всех, даже если они не полностью подходят
        top3 = sorted(tariffs, key=lambda t: t.rating, reverse=True)[:3]
    
    return [
        {
            "name": t.name,
            "price": t.price,
            "internet": t.internet,
            "minutes": t.minutes,
            "sms": getattr(t, "sms", 0),
            "rating": round(t.rating, 2),
            "is_suitable": (
                t.price <= user.max_price and
                t.internet >= user.min_internet and
                t.minutes >= user.min_minutes
            )
        }
        for t in top3
    ]
    for tariff in tariffs:
        evaluate_tariff(tariff, user, tariffs)

    top3 = sorted(tariffs, key=lambda t: t.rating, reverse=True)[:3]

    return [
        {
            "name": t.name,
            "price": t.price,
            "internet": t.internet,
            "minutes": t.minutes,
            "sms": getattr(t, "sms", 0),
            "rating": t.rating
        }
        for t in top3
    ]
