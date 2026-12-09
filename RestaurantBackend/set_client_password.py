from app import create_app, db
from app.models import Client
from werkzeug.security import generate_password_hash

app = create_app()

with app.app_context():
    # Находим клиента по email (Ольга)
    client = Client.query.filter_by(email='olga@mail.ru').first()

    if client:
        # Устанавливаем пароль 'client123'
        client.password_hash = generate_password_hash('client123')
        db.session.commit()
        print("✅ УСПЕХ! Для клиента olga@mail.ru установлен пароль: client123")
    else:
        print("❌ ОШИБКА: Клиент с email olga@mail.ru не найден в базе!")