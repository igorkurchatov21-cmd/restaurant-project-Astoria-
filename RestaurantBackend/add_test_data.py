from app import create_app
from app.models import db, Client, Supplier, Supply
from datetime import datetime

app = create_app()

with app.app_context():
    # 1. Добавляем клиентов
    names = ["Алексей Смирнов", "Мария Иванова", "Дмитрий Козлов", "Анна Соколова", "Игорь Попов",
             "Елена Лебедева", "Сергей Новиков", "Ольга Морозова", "Павел Волков", "Татьяна Соловьева"]

    for i, name in enumerate(names):
        email = f"client{i + 1}@mail.ru"
        if not Client.query.filter_by(email=email).first():
            c = Client(full_name=name, phone=f"+799900000{i + 1:02d}", email=email)
            c.set_password('client123')
            db.session.add(c)

    # 2. Добавляем поставщиков
    if Supplier.query.count() == 0:
        sups = [
            Supplier(name="Мясокомбинат 'Вкусно'", phone="+79004445566"),
            Supplier(name="Овощная база 'Солнечная'", phone="+79007778899"),
            Supplier(name="Молочный завод 'Молоко'", phone="+79006667788")
        ]
        db.session.add_all(sups)
        db.session.commit()

        supplies = [
            Supply(supplier_id=1, quantity=50, supply_date=datetime.now(), status='delivered'),
            Supply(supplier_id=2, quantity=100, supply_date=datetime.now(), status='pending'),
            Supply(supplier_id=3, quantity=200, supply_date=datetime.now(), status='delivered')
        ]
        db.session.add_all(supplies)

    db.session.commit()
    print("✅ База успешно дополнена клиентами, поставщиками и поставками!")