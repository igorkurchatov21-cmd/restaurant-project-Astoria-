from app import create_app
from app.models import db, Order, OrderItem, Dish, Client
from datetime import datetime
import random

app = create_app()

with app.app_context():
    clients = Client.query.all()
    dishes = Dish.query.all()

    if not clients or not dishes:
        print("❌ Ошибка: сначала добавь клиентов и блюда в базу!")
    else:
        print("Генерируем заказы...")
        statuses = ['paid', 'paid', 'paid', 'in_progress', 'new']  # Большинство оплаченных

        for i in range(15):
            client = random.choice(clients)
            new_order = Order(
                client_id=client.client_id,
                restaurant_id=1,
                order_datetime=datetime.now(),
                status=random.choice(statuses),
                total_amount=0
            )
            db.session.add(new_order)
            db.session.flush()

            total = 0
            for _ in range(random.randint(1, 3)):
                dish = random.choice(dishes)
                qty = random.randint(1, 2)
                db.session.add(OrderItem(order_id=new_order.order_id, dish_id=dish.dish_id, quantity=qty,
                                         price_at_order=dish.price))
                total += float(dish.price) * qty

            new_order.total_amount = total

        db.session.commit()
        print("✅ Успешно создано 15 заказов! Теперь на дашборде будут цифры.")