from flask import Blueprint, request, jsonify, current_app
import jwt
from app.models import db, Review

reviews_bp = Blueprint('reviews', __name__)

@reviews_bp.route('/', methods=['POST'])
def add_review():
    auth = request.headers.get('Authorization')
    if not auth: return jsonify({"error": "Требуется авторизация"}), 401
    try:
        user = jwt.decode(auth.split(" ")[1], current_app.config['SECRET_KEY'], algorithms=['HS256'])
    except: return jsonify({"error": "Ошибка токена"}), 401

    data = request.json
    new_review = Review(
        client_id=user['user_id'],
        order_id=data['order_id'],
        rating=int(data['rating']),
        comment=data['comment']
    )
    db.session.add(new_review)
    db.session.commit()
    return jsonify({"message": "Спасибо за отзыв!"}), 201