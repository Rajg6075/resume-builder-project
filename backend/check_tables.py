import psycopg2
conn = psycopg2.connect(host='localhost', user='postgres', password='123456', database='resume_builder')
cur = conn.cursor()
cur.execute("SELECT table_name FROM information_schema.tables WHERE table_schema = 'public'")
print([r[0] for r in cur.fetchall()])
conn.close()
