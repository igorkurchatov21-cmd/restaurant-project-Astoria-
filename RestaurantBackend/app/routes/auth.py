from flask import Blueprint, request, jsonify
from werkzeug.security import check_password_hash, generate_password_hash
from app.models import Employee, Client
from app import db

auth_bp = Blueprint('auth', __name__)


@auth_bp.route('/login', methods=['POST'])
def login():
    data = request.json
    login_val = data.get('login')
    password = data.get('password')

    # 1. Проверяем Сотрудников (Админ/Менеджер)
    user = Employee.query.filter_by(login=login_val).first()
    if user and check_password_hash(user.password_hash, password):
        # Если роль 1 - админ, иначе менеджер
        role_name = "admin" if user.role_id == 1 else "manager"
        return jsonify({"role": role_name, "user": user.full_name}), 200

    # 2. Проверяем Клиентов
    client = Client.query.filter_by(email=login_val).first()
    if client and client.password_hash and check_password_hash(client.password_hash, password):
        return jsonify({"role": "client", "user": client.full_name, "client_id": client.client_id}), 200

    return jsonify({"error": "Неверный логин или пароль"}), 401


@auth_bp.route('/register', methods=['POST'])
def register():
    data = request.json
    if Client.query.filter_by(email=data.get('email')).first():
        return jsonify({"error": "Email уже занят"}), 400

    new_client = Client(
        full_name=data.get('full_name'),
        email=data.get('email'),
        phone=data.get('phone'),
        password_hash=generate_password_hash(data.get('password'))
    )
    db.session.add(new_client)
    db.session.commit()
    return jsonify({"message": "OK"}), 201