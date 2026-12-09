from app import create_app
from app.models import db, Employee
from werkzeug.security import generate_password_hash

app = create_app()

with app.app_context():
    # Удаляем старых пользователей
    Employee.query.filter(Employee.login.in_(['admin', 'manager'])).delete(synchronize_session=False)
    db.session.commit()

    # Создаем новых с правильными паролями
    admin = Employee(full_name='Главный Администратор', login='admin', password_hash=generate_password_hash('admin123'),
                     role_id=1, restaurant_id=1)
    manager = Employee(full_name='Петров Петр (Менеджер)', login='manager',
                       password_hash=generate_password_hash('manager123'), role_id=2, restaurant_id=1)

    db.session.add(admin)
    db.session.add(manager)
    db.session.commit()
    print("✅ Пароли обновлены! (admin/admin123, manager/manager123)")