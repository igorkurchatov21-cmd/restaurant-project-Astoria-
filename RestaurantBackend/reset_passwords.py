from app import create_app, db
from app.models import Employee, Client
from werkzeug.security import generate_password_hash

app = create_app()

with app.app_context():
    # 1. Админ (логин admin, пароль admin123)
    admin = Employee.query.filter_by(login='admin').first()
    if admin:
        admin.password_hash = generate_password_hash('admin123')
    else:
        admin = Employee(full_name='Главный Директор', login='admin', password_hash=generate_password_hash('admin123'),
                         role_id=1, restaurant_id=1)
        db.session.add(admin)

    # 2. Менеджер (логин manager, пароль manager123)
    manager = Employee.query.filter_by(login='manager').first()
    if manager:
        manager.password_hash = generate_password_hash('manager123')
    else:
        manager = Employee(full_name='Петров Петр (Менеджер)', login='manager',
                           password_hash=generate_password_hash('manager123'), role_id=2, restaurant_id=1)
        db.session.add(manager)

    # 3. Клиент (логин olga@mail.ru, пароль client123)
    client = Client.query.filter_by(email='olga@mail.ru').first()
    if client:
        client.password_hash = generate_password_hash('client123')

    db.session.commit()
    print("==========================================")
    print("ПАРОЛИ УСПЕШНО ОБНОВЛЕНЫ!")
    print("Админ: логин 'admin', пароль 'admin123'")
    print("Менеджер: логин 'manager', пароль 'manager123'")
    print("Клиент: логин 'olga@mail.ru', пароль 'client123'")
    print("==========================================")