from pathlib import Path
from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base, sessionmaker

BASE_DIR = Path(__file__).resolve().parent
DATABASE_URL = f"sqlite:///{BASE_DIR / 'patent_checker.db'}"

engine = create_engine(
    DATABASE_URL,
    connect_args={"check_same_thread": False},
)
SessionLocal = sessionmaker(bind=engine, autoflush=False, autocommit=False)
Base = declarative_base()

def init_db():
    from . import models  # noqa: F401
    Base.metadata.create_all(bind=engine)
    
    # Safe SQLite schema migration for role, auth_provider, organization
    try:
        with engine.connect() as conn:
            cursor = conn.connection.cursor()
            cursor.execute("PRAGMA table_info(users);")
            existing_cols = [row[1] for row in cursor.fetchall()]
            
            if "role" not in existing_cols:
                cursor.execute("ALTER TABLE users ADD COLUMN role VARCHAR(50) DEFAULT 'user';")
            if "auth_provider" not in existing_cols:
                cursor.execute("ALTER TABLE users ADD COLUMN auth_provider VARCHAR(50) DEFAULT 'local';")
            if "organization" not in existing_cols:
                cursor.execute("ALTER TABLE users ADD COLUMN organization VARCHAR(120) DEFAULT '';")
                
            conn.connection.commit()
    except Exception as e:
        print(f"[init_db] Column check/migration notice: {e}")

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
