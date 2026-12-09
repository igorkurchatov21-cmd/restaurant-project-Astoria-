class Config:
    SECRET_KEY = 'super-secret-key'

    SQLALCHEMY_DATABASE_URI = 'mysql+pymysql://root:root@localhost/restaurant_db?charset=utf8mb4'
    SQLALCHEMY_TRACK_MODIFICATIONS = False