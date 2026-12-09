from flask import Blueprint, jsonify, request
from app import db
from app.models import Employee, Client, Dish, Supplier, Supply
from sqlalchemy import text
from werkzeug.security import generate_password_hash

admin_bp = Blueprint('admin', __name__)


# --- СВОДКА ---
@admin_bp.route('/dashboard', methods=['GET'])
def get_dashboard():
    revenue = db.session.execute(text("SELECT SUM(total_amount) FROM orders WHERE status = 'paid'")).scalar() or 0
    active_orders = db.session.execute(
        text("SELECT COUNT(*) FROM orders WHERE status IN ('new', 'in_progress')")).scalar() or 0
    avg_check = db.session.execute(text("SELECT average_check FROM v_average_check")).scalar() or 0
    top_dishes = db.session.execute(text("SELECT dish_name, total_sold FROM v_top_5_dishes")).fetchall()

    total_clients = Client.query.count()
    total_dishes = Dish.query.count()
    total_staff = Employee.query.count()

    return jsonify({
        "revenue": float(revenue),
        "active_orders": active_orders,
        "avg_check": float(avg_check),
        "top_dishes": [{"name": r[0], "sold": r[1]} for r in top_dishes],
        "total_clients": total_clients,
        "total_dishes": total_dishes,
        "total_staff": total_staff
    })


# --- СОТРУДНИКИ (CRUD) ---
@admin_bp.route('/staff', methods=['GET'])
def get_staff():
    result = db.session.execute(text(
        "SELECT e.employee_id, e.full_name, e.login, r.name as role FROM employees e JOIN roles r ON e.role_id = r.role_id")).fetchall()
    return jsonify([{"id": r[0], "name": r[1], "login": r[2], "role": r[3]} for r in result])


@admin_bp.route('/staff', methods=['POST'])
def add_staff():
    data = request.json
    if Employee.query.filter_by(login=data['login']).first():
        return jsonify({"error": "Логин занят"}), 400

    new_emp = Employee(
        full_name=data['name'],
        login=data['login'],
        password_hash=generate_password_hash(data['password']),
        role_id=2,  # По умолчанию создаем Менеджера
        restaurant_id=1
    )
    db.session.add(new_emp)
    db.session.commit()
    return jsonify({"message": "Сотрудник добавлен"}), 201


@admin_bp.route('/staff/<int:id>', methods=['DELETE'])
def delete_staff(id):
    emp = Employee.query.get(id)
    if emp:
        if emp.login == 'admin':
            return jsonify({"error": "Нельзя удалить главного админа"}), 403
        db.session.delete(emp)
        db.session.commit()
        return jsonify({"message": "Удален"}), 200
    return jsonify({"error": "Не найден"}), 404


# --- ПОСТАВЩИКИ (CRUD) ---
@admin_bp.route('/suppliers', methods=['GET'])
def get_suppliers():
    suppliers = Supplier.query.all()
    return jsonify([{"id": s.supplier_id, "name": s.name, "phone": s.phone} for s in suppliers])


@admin_bp.route('/suppliers', methods=['POST'])
def add_supplier():
    data = request.json
    new_supplier = Supplier(name=data['name'], phone=data['phone'])
    db.session.add(new_supplier)
    db.session.commit()
    return jsonify({"message": "Поставщик добавлен"}), 201


@admin_bp.route('/suppliers/<int:id>', methods=['DELETE'])
def delete_supplier(id):
    supplier = Supplier.query.get(id)
    if supplier:
        db.session.delete(supplier)
        db.session.commit()
        return jsonify({"message": "Удален"}), 200
    return jsonify({"error": "Не найден"}), 404


# --- СКЛАДЫ (ИНГРЕДИЕНТЫ) ---
@admin_bp.route('/ingredients', methods=['GET'])
def get_ingredients():
    result = db.session.execute(
        text("SELECT ingredient_id, name, unit, current_stock, min_stock FROM ingredients")).fetchall()
    return jsonify(
        [{"id": r[0], "name": r[1], "unit": r[2], "stock": float(r[3]), "min_stock": float(r[4])} for r in result])


@admin_bp.route('/ingredients/<int:id>', methods=['PUT'])
def update_ingredient(id):
    db.session.execute(text("UPDATE ingredients SET current_stock = :s WHERE ingredient_id = :id"),
                       {"s": request.json.get('stock'), "id": id})
    db.session.commit()
    return jsonify({"message": "Остаток обновлен"}), 200


# --- ЗАКАЗЫ ---
@admin_bp.route('/orders', methods=['GET'])
def get_all_orders():
    result = db.session.execute(text(
        "SELECT o.order_id, c.full_name, o.order_datetime, o.status, o.total_amount FROM orders o LEFT JOIN clients c ON o.client_id = c.client_id ORDER BY o.order_id DESC")).fetchall()
    return jsonify([{"id": r[0], "client": r[1] or "Гость", "date": r[2].strftime('%d.%m.%Y %H:%M'), "status": r[3],
                     "total": float(r[4])} for r in result])


@admin_bp.route('/orders/<int:id>/status', methods=['PUT'])
def update_order_status(id):
    db.session.execute(text("UPDATE orders SET status = :s WHERE order_id = :id"),
                       {"s": request.json.get('status'), "id": id})
    db.session.commit()
    return jsonify({"message": "OK"}), 200


@admin_bp.route('/orders/<int:id>', methods=['DELETE'])
def delete_order(id):
    db.session.execute(text("DELETE FROM orders WHERE order_id = :id"), {"id": id})
    db.session.commit()
    return jsonify({"message": "Удален"}), 200


# --- МЕНЮ ---
@admin_bp.route('/menu', methods=['GET'])
def get_admin_menu():
    result = db.session.execute(text(
        "SELECT d.dish_id, d.name, d.price, c.name as category, d.image_url FROM dishes d JOIN categories c ON d.category_id = c.category_id")).fetchall()
    return jsonify([{"id": r[0], "name": r[1], "price": float(r[2]), "category": r[3], "image": r[4]} for r in result])


@admin_bp.route('/menu', methods=['POST'])
def add_dish():
    data = request.json
    new_dish = Dish(name=data['name'], price=data['price'], category_id=data['category_id'],
                    image_url=data['image_url'])
    db.session.add(new_dish)
    db.session.commit()
    return jsonify({"message": "OK"}), 201


@admin_bp.route('/menu/<int:dish_id>', methods=['PUT'])
def update_dish(dish_id):
    dish = Dish.query.get(dish_id)
    if dish:
        if 'price' in request.json: dish.price = request.json['price']
        db.session.commit()
    return jsonify({"message": "OK"}), 200


@admin_bp.route('/menu/<int:dish_id>', methods=['DELETE'])
def delete_dish(dish_id):
    try:
        db.session.execute(text("DELETE FROM dishes WHERE dish_id = :id"), {"id": dish_id})
        db.session.commit()
        return jsonify({"message": "OK"}), 200
    except Exception:
        db.session.rollback()
        return jsonify({"error": "Блюдо в заказах"}), 400


# --- КЛИЕНТЫ И БРОНИ ---
@admin_bp.route('/clients', methods=['GET'])
def get_clients():
    result = db.session.execute(text("SELECT client_id, full_name, email, phone FROM clients")).fetchall()
    return jsonify([{"id": r[0], "name": r[1], "email": r[2], "phone": r[3]} for r in result])


@admin_bp.route('/reservations', methods=['GET'])
def get_reservations():
    result = db.session.execute(text("""
        SELECT r.reservation_id, c.full_name, rt.table_number, r.reservation_datetime, r.guests_count, r.status 
        FROM reservations r JOIN clients c ON r.client_id = c.client_id JOIN restaurant_tables rt ON r.table_id = rt.table_id
        ORDER BY r.reservation_datetime DESC
    """)).fetchall()
    return jsonify([{"id": r[0], "client": r[1], "table": r[2], "date": r[3].strftime('%d.%m.%Y %H:%M'), "guests": r[4],
                     "status": r[5]} for r in result])


@admin_bp.route('/reservations/<int:id>', methods=['DELETE'])
def delete_reservation(id):
    db.session.execute(text("DELETE FROM reservations WHERE reservation_id = :id"), {"id": id})
    db.session.commit()
    return jsonify({"message": "OK"}), 200