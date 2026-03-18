"""Database migration script to add missing columns"""
import sqlite3
import os

def migrate_database():
    db_path = os.path.join(os.path.dirname(__file__), "resume_builder.db")
    
    if not os.path.exists(db_path):
        print(f"Database file not found at {db_path}")
        return
    
    conn = sqlite3.connect(db_path)
    cursor = conn.cursor()
    
    # Check current columns
    cursor.execute("PRAGMA table_info(resumes)")
    columns = [col[1] for col in cursor.fetchall()]
    print(f"Current columns: {columns}")
    
    # Add data column if missing
    if "data" not in columns:
        print("Adding 'data' column...")
        cursor.execute("ALTER TABLE resumes ADD COLUMN data TEXT")
        print("Added 'data' column")
    
    # Add template_id column if missing
    if "template_id" not in columns:
        print("Adding 'template_id' column...")
        cursor.execute("ALTER TABLE resumes ADD COLUMN template_id TEXT DEFAULT 'modern'")
        print("Added 'template_id' column")
    
    conn.commit()
    conn.close()
    print("Migration completed successfully!")

if __name__ == "__main__":
    migrate_database()
