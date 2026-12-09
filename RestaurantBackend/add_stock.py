from app import create_app
from app.models import db, Ingredient

app = create_app()

with app.app_context():
    print("Добавляем продукты на склад...")

    Ingredient.query.delete()
    db.session.commit()

    products = [
        Ingredient(name="Мясо (мраморная говядина)", unit="кг", current_stock=45.5, min_stock=10.0),
        Ingredient(name="Куриное филе", unit="кг", current_stock=30.0, min_stock=15.0),
        Ingredient(name="Сыр Пармезан", unit="кг", current_stock=8.5, min_stock=3.0),
        Ingredient(name="Моцарелла", unit="кг", current_stock=12.0, min_stock=5.0),
        Ingredient(name="Томаты черри", unit="кг", current_stock=25.0, min_stock=10.0),
        Ingredient(name="Спагетти", unit="кг", current_stock=40.0, min_stock=15.0),
        Ingredient(name="Лосось", unit="кг", current_stock=15.0, min_stock=5.0),
        Ingredient(name="Картофель", unit="кг", current_stock=60.0, min_stock=20.0),
        Ingredient(name="Сливки 33%", unit="л", current_stock=18.0, min_stock=5.0),
        Ingredient(name="Булочки для бургера", unit="шт", current_stock=50.0, min_stock=20.0)
    ]

    db.session.add_all(products)
    db.session.commit()

    print("✅ Склад успешно заполнен 10 позициями!")