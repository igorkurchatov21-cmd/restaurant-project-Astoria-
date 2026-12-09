from flask import Blueprint, jsonify
from app.models import Dish

menu_bp = Blueprint('menu', __name__)

@menu_bp.route('/', methods=['GET'])
def get_menu():
    dishes = Dish.query.all()
    return jsonify([{
        "id": d.dish_id,
        "name": d.name,
        "price": float(d.price) if d.price else 0.0,
        "description": d.description or "",
        "image_url": d.image_url or "",
        "category_id": d.category_id
    } for d in dishes])