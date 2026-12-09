from app import create_app
from app.models import db, Dish

app = create_app()

# Твои ссылки
images = {
    "брускетта": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSu7L5InlCychAPZ_DUdRkzEuIYWT5zFsoluaK9CMjomHW0Od5Aqya8byg&s=10",
    "салат с креветками": "https://images.gastronom.ru/UZpgV__xV7-v0u6X-jwp93bVZ_xc2Zows_m1tYUasFQ/pr:recipe-cover-image/g:ce/rs:auto:0:0:0/L2Ntcy9hbGwtaW1hZ2VzL2I3MGY4ZThmLTA0MjEtNDIyNC1hYjA2LWQwZTVkNjgxMDQ3MS5qcGc.webp",
    "тартар": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlV0_n410kh6VS6-HtmlTvJWHaHjU6WBYpiALZR1blYjlsFsAMrOurBvIo&s=10",
    "сырная тарелка": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQylobdmwUybRm0k4jpcDmGurlhXwFe8x_9ly6EDcsIJiDS0Xuvh5G-p60&s=10",
    "карбонара": "https://static.tildacdn.com/tild6164-6239-4561-a130-376437623033/_4.png",
    "ризотто": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSc6ApKBN98JjkM4mxZhwnp020-SCxrJ-I2VQF6zCBkJ1Lc3d7Bf3fWFB6&s=10",
    "стейк": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoQkG55lMEELU9TIXNI4FD1w8iEh0XauELn8ACfANw0mVeLWnFnVruZPk&s=10",
    "лосось": "https://weber-russia.ru/media/blog_images/id272_recipe_269/recipe_269.png",
    "бургер": "https://api.mrlim.ru/storage/images/shop_product/597/74d6cf76.jpg",
    "тирамису": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ18cKjHQvKATFJXde5EC7hA88qRl320zWbTTsypdxs9J7VPI4ws0nRDCe1&s=10",
    "чизкейк": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkohYFX0aghLJLwLfZ_OPkO313CSe6c_-vdiNqMZNWvA&s=10",
    "фондан": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWIEKiAz7Mv67WIsVZCCRMDN6qm08D1KTzxoOrePo3kjpN9q4A7zOTTxKB&s=10",
    "лимонад": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIkQL71N_m4OjsfAjwIBI0X95KkT_sW0S86PUjltyIvu6WEBwhN5h1W18&s=10",
    "капучино": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOAprUbQ8EAXLUAV6UyKmIj-AMFKz27qb1OrwmO0LaZT1xZo-j1UOSOki4&s=10",
    "сок": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8-qoYx3G_KOttdrSPW_jeiNcTGki1mPwozdTLDtColRpFUQyPkhRJCw&s=10",
    "вино": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkHyS1_B9WLNu0BDaJXvth_kelXL2lh8gybx_pHU4Mvn7_ZBYfzI2PAh94&s=10",
}

with app.app_context():
    dishes = Dish.query.all()
    updated_count = 0

    for dish in dishes:
        dish_name_lower = dish.name.lower()

        for key, url in images.items():
            if key in dish_name_lower:
                dish.image_url = url
                updated_count += 1
                break

    db.session.commit()
    print(f"✅ Успешно обновлено картинок: {updated_count}")