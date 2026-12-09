from flask import Blueprint, jsonify, request
from app import db
from sqlalchemy import text

# --- БЛЮПРИНТ ДОЛЖЕН БЫТЬ СОЗДАН ДО МАРШРУТОВ ---
orders_bp = Blueprint('orders', __name__)


@orders_bp.route('/my-orders/<int:client_id>', methods=['GET'])
def get_my_orders(client_id):
    query = text("""
        SELECT o.order_id, o.order_datetime, o.status, o.total_amount,
               d.name as dish_name, oi.quantity, oi.price_at_order
        FROM orders o
        JOIN order_items oi ON o.order_id = oi.order_id
        JOIN dishes d ON oi.dish_id = d.dish_id
        WHERE o.client_id = :client_id
        ORDER BY o.order_id DESC
    """)
    result = db.session.execute(query, {"client_id": client_id}).fetchall()

    orders_dict = {}
    for row in result:
        o_id = row[0]
        if o_id not in orders_dict:
            orders_dict[o_id] = {
                "order_id": o_id,
                "date": row[1].strftime('%d.%m.%Y %H:%M') if row[1] else "",
                "status": row[2],
                "total": float(row[3]),
                "items": []
            }
        orders_dict[o_id]["items"].append({
            "name": row[4],
            "quantity": row[5],
            "price": float(row[6])
        })
    return jsonify(list(orders_dict.values()))


@orders_bp.route('/create', methods=['POST'])
def create_real_order():
    data = request.json
    client_id = data.get('client_id')
    items = data.get('items')

    if not items:
        return jsonify({"error": "Корзина пуста"}), 400

    total = sum(item['price'] * item['quantity'] for item in items)

    query = text("""
        INSERT INTO orders (client_id, restaurant_id, status, total_amount) 
        VALUES (:client_id, 1, 'new', :total)
    """)
    result = db.session.execute(query, {"client_id": client_id, "total": total})
    new_order_id = result.lastrowid

    for item in items:
        query_item = text("""
            INSERT INTO order_items (order_id, dish_id, quantity, price_at_order) 
            VALUES (:order_id, :dish_id, :quantity, :price)
        """)
        db.session.execute(query_item, {
            "order_id": new_order_id,
            "dish_id": item['id'],
            "quantity": item['quantity'],
            "price": item['price']
        })

    db.session.commit()
    return jsonify({"message": "Заказ оформлен", "order_id": new_order_id}), 201


@orders_bp.route('/delete/<int:order_id>', methods=['DELETE'])
def delete_order(order_id):
    query = text("DELETE FROM orders WHERE order_id = :order_id")
    db.session.execute(query, {"order_id": order_id})
    db.session.commit()
    return jsonify({"message": f"Заказ №{order_id} удален"}), 200