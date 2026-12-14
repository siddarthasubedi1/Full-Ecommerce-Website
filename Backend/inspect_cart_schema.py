import os
import django

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "Backend.settings")
django.setup()

from django.db import connection

with connection.cursor() as cursor:
    cursor.execute("SET statement_timeout = 10000")
    cursor.execute("SET lock_timeout = 5000")

    print("\n--- Migration history ---")
    cursor.execute(
        "SELECT app, name FROM django_migrations "
        "WHERE app IN (%s, %s) ORDER BY app, name",
        ["cart", "product_app"]
    )
    for row in cursor.fetchall():
        print(row)

    print("\n--- CartItem table columns ---")
    cursor.execute("""
        SELECT column_name, data_type, is_nullable
        FROM information_schema.columns
        WHERE table_schema = current_schema()
        AND table_name = 'cart_cartitem'
        ORDER BY ordinal_position
    """)
    for row in cursor.fetchall():
        print(row)

    print("\n--- CartItem constraints ---")
    cursor.execute("""
        SELECT conname, pg_get_constraintdef(oid)
        FROM pg_constraint
        WHERE conrelid = 'cart_cartitem'::regclass
        ORDER BY conname
    """)
    for row in cursor.fetchall():
        print(row)

print("\nInspection completed.")
