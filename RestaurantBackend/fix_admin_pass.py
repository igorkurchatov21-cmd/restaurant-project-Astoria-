from app import create_app, db
from app.models import Employee
from werkzeug.security import generate_password_hash

app = create_app()

with app.app_context():
    # Ищем админа в базе
    admin = Employee.query.filter_by(login='admin').first()

    if admin:
        admin.password_hash = generate_password_hash('admin123')
        db.session.commit()
        print("УСПЕХ! Пароль для 'admin' изменен на: admin123")
    else:
        print("ОШИБКА: Пользователь 'admin' не найден в базе!")