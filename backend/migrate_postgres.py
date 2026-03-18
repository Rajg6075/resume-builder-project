"""PostgreSQL Migration Script - Add missing columns to resumes table"""
import psycopg2
import os
from dotenv import load_dotenv

load_dotenv()

# Default PostgreSQL connection
DATABASE_URL = os.getenv("DATABASE_URL", "postgresql://postgres:password@localhost:5432/resume_builder")

def migrate():
    """Add missing columns to resumes table in PostgreSQL"""
    # Parse connection string
    # Format: postgresql://user:password@host:port/dbname
    conn_str = DATABASE_URL.replace("postgresql://", "")
    user_pass, host_port_db = conn_str.split("@")
    user, password = user_pass.split(":")
    host_port, dbname = host_port_db.split("/")
    
    if ":" in host_port:
        host, port = host_port.split(":")
        port = int(port)
    else:
        host = host_port
        port = 5432
    
    print(f"Connecting to PostgreSQL at {host}:{port}/{dbname}...")
    
    try:
        conn = psycopg2.connect(
            host=host,
            port=port,
            dbname=dbname,
            user=user,
            password=password
        )
        cursor = conn.cursor()
        
        # Check current columns
        cursor.execute("""
            SELECT column_name 
            FROM information_schema.columns 
            WHERE table_name = 'resumes'
        """)
        columns = [row[0] for row in cursor.fetchall()]
        print(f"Current columns in 'resumes' table: {columns}")
        
        # Add data column if missing
        if "data" not in columns:
            print("Adding 'data' column...")
            cursor.execute("ALTER TABLE resumes ADD COLUMN data TEXT")
            conn.commit()
            print("✓ Added 'data' column")
        else:
            print("✓ 'data' column already exists")
        
        # Add template_id column if missing
        if "template_id" not in columns:
            print("Adding 'template_id' column...")
            cursor.execute("ALTER TABLE resumes ADD COLUMN template_id VARCHAR(50) DEFAULT 'modern'")
            conn.commit()
            print("✓ Added 'template_id' column")
        else:
            print("✓ 'template_id' column already exists")
        
        cursor.close()
        conn.close()
        print("\n✅ Migration completed successfully!")
        
    except Exception as e:
        print(f"\n❌ Error: {e}")
        print("\nMake sure PostgreSQL is running and the database exists.")
        print("You can also manually run these SQL commands in pgAdmin/psql:")
        print("""
    ALTER TABLE resumes ADD COLUMN data TEXT;
    ALTER TABLE resumes ADD COLUMN template_id VARCHAR(50) DEFAULT 'modern';
        """)

if __name__ == "__main__":
    migrate()
