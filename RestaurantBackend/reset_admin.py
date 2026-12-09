from app import create_app, db
from app.models import Employee
from werkzeug.security import generate_password_hash

app = create_app()
with app.app_context():
    # Админ (роль 1)
    admin = Employee.query.filter_by(login='admin').first()
    if not admin:
        admin = Employee(full_name='Главный Директор', login='admin', password_hash=generate_password_hash('12345'),
                         role_id=1, restaurant_id=1)
        db.session.add(admin)
    else:
        admin.password_hash = generate_password_hash('12345')

    # Менеджер (роль 2)
    manager = Employee.query.filter_by(login='manager').first()
    if not manager:
        manager = Employee(full_name='Петров Петр (Менеджер)', login='manager',
                           password_hash=generate_password_hash('12345'), role_id=2, restaurant_id=1)
        db.session.add(manager)
    else:
        manager.password_hash = generate_password_hash('12345')

    db.session.commit()
    print("УСПЕХ! Созданы/обновлены: admin/12345 и manager/12345")