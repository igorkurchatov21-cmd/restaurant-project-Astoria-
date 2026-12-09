from app import create_app
from app.models import db, Employee
from werkzeug.security import generate_password_hash

app = create_app()

with app.app_context():

    Employee.query.filter_by(login='admin').delete()
    db.session.commit()


    new_admin = Employee(
        full_name='Главный Админ',
        login='admin',
        password_hash=generate_password_hash('admin123'),
        role_id=1,
        restaurant_id=1
    )
    db.session.add(new_admin)
    db.session.commit()
    print("✅ Пароль админа сброшен: логин 'admin', пароль 'admin123'")