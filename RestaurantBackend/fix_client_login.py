from app import create_app, db
from app.models import Employee, Client
from werkzeug.security import generate_password_hash

app = create_app()

with app.app_context():
    # Для Админа
    admin = Employee.query.filter_by(login='admin').first()
    if admin: admin.password_hash = generate_password_hash('admin123')

    # Для Менеджера
    manager = Employee.query.filter_by(login='manager').first()
    if manager: manager.password_hash = generate_password_hash('manager123')

    # Для Клиента (Ольги) - делаем ей почту client@mail.ru для удобства!
    client = Client.query.filter_by(email='olga@mail.ru').first()
    if client:
        client.email = 'client@mail.ru'  # Меняем почту на client@mail.ru
        client.password_hash = generate_password_hash('client123')

    db.session.commit()
    print("ПАРОЛИ И ЛОГИНЫ ОБНОВЛЕНЫ!")
    print("Теперь клиент заходит так: Логин: client@mail.ru | Пароль: client123")