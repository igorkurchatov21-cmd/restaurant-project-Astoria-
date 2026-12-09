from flask import Blueprint, jsonify
from app.models import Dish

menu_bp = Blueprint('menu', __name__)

@menu_bp.route('', methods=['GET'], strict_slashes=False)
def get_menu():
    dishes = Dish.query.all()
    result = []
    for d in dishes:
        result.append({
            "id": d.dish_id,
            "name": d.name,
            "price": float(d.price),
            "category": d.category.name if d.category else "Разное",
            "image_url": d.image_url,
            "description": d.description
        })
    return jsonify(result)