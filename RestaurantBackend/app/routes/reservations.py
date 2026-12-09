from flask import Blueprint, request, jsonify, current_app
import jwt
from app.models import db, Reservation
from datetime import datetime

reservations_bp = Blueprint('reservations', __name__)


def get_user(req):
    auth = req.headers.get('Authorization')
    if not auth: return None
    try:
        return jwt.decode(auth.split(" ")[1], current_app.config['SECRET_KEY'], algorithms=['HS256'])
    except:
        return None


@reservations_bp.route('/', methods=['POST'])
def create_reservation():
    user = get_user(request)
    if not user or user['role'] != 'client':
        return jsonify({"error": "Требуется авторизация клиента"}), 401

    data = request.json
    try:
        res_date = datetime.strptime(data['datetime'], "%Y-%m-%dT%H:%M")
        new_res = Reservation(
            client_id=user['user_id'], table_id=1, reservation_datetime=res_date,
            guests_count=int(data['guests']), status='active'
        )
        db.session.add(new_res)
        db.session.commit()
        return jsonify({"message": "Столик забронирован"}), 201
    except Exception as e:
        return jsonify({"error": str(e)}), 400



@reservations_bp.route('/my', methods=['GET'])
def my_reservations():
    user = get_user(request)
    if not user or user['role'] != 'client':
        return jsonify({"error": "Доступ запрещен"}), 403

    res = Reservation.query.filter_by(client_id=user['user_id']).order_by(Reservation.reservation_datetime.desc()).all()
    return jsonify([{
        "id": r.reservation_id,
        "date": r.reservation_datetime.strftime("%d.%m.%Y %H:%M"),
        "guests": r.guests_count,
        "status": r.status
    } for r in res])