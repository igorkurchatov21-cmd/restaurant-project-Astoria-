from flask_sqlalchemy import SQLAlchemy
from werkzeug.security import generate_password_hash, check_password_hash

db = SQLAlchemy()

class Client(db.Model):
    __tablename__ = 'clients'
    client_id = db.Column(db.Integer, primary_key=True)
    full_name = db.Column(db.String(150), nullable=False)
    phone = db.Column(db.String(20), unique=True)
    email = db.Column(db.String(100), unique=True)
    password_hash = db.Column(db.String(255))
    def set_password(self, password): self.password_hash = generate_password_hash(password)
    def check_password(self, password): return check_password_hash(self.password_hash, password) if self.password_hash else False

class Employee(db.Model):
    __tablename__ = 'employees'
    employee_id = db.Column(db.Integer, primary_key=True)
    full_name = db.Column(db.String(150))
    login = db.Column(db.String(50), unique=True)
    password_hash = db.Column(db.String(255))
    role_id = db.Column(db.Integer)
    restaurant_id = db.Column(db.Integer)
    def check_password(self, password): return check_password_hash(self.password_hash, password)

class DiModel):
    __tablename__ = 'dishes'
    dish_id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.Strinsh(db.g(150))
    category_id = db.Column(db.Integer)
    price = db.Column(db.Numeric(10, 2))
    image_url = db.Column(db.String(500))
    description = db.Column(db.Text)

class Order(db.Model):
    __tablename__ = 'orders'
    order_id = db.Column(db.Integer, primary_key=True)
    client_id = db.Column(db.Integer)
    restaurant_id = db.Column(db.Integer)
    order_datetime = db.Column(db.DateTime)
    status = db.Column(db.String(20))
    total_amount = db.Column(db.Numeric(10, 2))

class OrderItem(db.Model):
    __tablename__ = 'order_items'
    order_item_id = db.Column(db.Integer, primary_key=True)
    order_id = db.Column(db.Integer)
    dish_id = db.Column(db.Integer)
    quantity = db.Column(db.Integer)
    price_at_order = db.Column(db.Numeric(10, 2))

class Ingredient(db.Model):
    __tablename__ = 'ingredients'
    ingredient_id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(150))
    unit = db.Column(db.String(20))
    current_stock = db.Column(db.Numeric(10, 2))
    min_stock = db.Column(db.Numeric(10, 2))

class Reservation(db.Model):
    __tablename__ = 'reservations'
    reservation_id = db.Column(db.Integer, primary_key=True)
    client_id = db.Column(db.Integer)
    table_id = db.Column(db.Integer)
    reservation_datetime = db.Column(db.DateTime)
    guests_count = db.Column(db.Integer)
    status = db.Column(db.String(20))

class Review(db.Model):
    __tablename__ = 'reviews'
    review_id = db.Column(db.Integer, primary_key=True)
    client_id = db.Column(db.Integer)
    order_id = db.Column(db.Integer)
    rating = db.Column(db.Integer)
    comment = db.Column(db.Text)
    created_at = db.Column(db.DateTime, default=db.func.now())

class Supplier(db.Model):
    __tablename__ = 'suppliers'
    supplier_id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(150))
    phone = db.Column(db.String(20))

class Supply(db.Model):
    __tablename__ = 'supplies'
    supply_id = db.Column(db.Integer, primary_key=True)
    supplier_id = db.Column(db.Integer)
    quantity = db.Column(db.Numeric(10, 2))
    supply_date = db.Column(db.DateTime)
    status = db.Column(db.String(20))