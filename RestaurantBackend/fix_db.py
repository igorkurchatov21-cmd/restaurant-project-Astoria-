from app import create_app
from app.models import db
from sqlalchemy import text

app = create_app()

with app.app_context():
    print("Проверяем базу данных...")

    try:
        # Пытаемся добавить колонку description
        db.session.execute(text("ALTER TABLE dishes ADD COLUMN description TEXT;"))
        db.session.commit()
        print("✅ Колонка 'description' успешно добавлена в таблицу dishes!")
    except Exception as e:
        # Если колонка уже есть, скрипт просто напишет об этом и продолжит
        db.session.rollback()
        print("ℹ️ Колонка 'description' уже существует или возникла ошибка:", e)

    try:
        # Заполняем описания для всех блюд, у которых их нет
        db.session.execute(
            text("UPDATE dishes SET description = 'Изысканное блюдо от нашего шеф-повара.' WHERE description IS NULL;"))
        db.session.commit()
        print("✅ Описания для всех блюд заполнены!")
    except Exception as e:
        print("Ошибка при заполнении описаний:", e)