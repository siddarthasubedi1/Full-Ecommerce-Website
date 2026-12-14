
import os
import django

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "Backend.settings")
django.setup()

from django.db import connection

print("Testing migration history...")

with connection.cursor() as cursor:
    cursor.execute("SET statement_timeout = 5000")
    cursor.execute("SET lock_timeout = 5000")

    cursor.execute(
        "SELECT app, name FROM django_migrations "
        "WHERE app = %s ORDER BY name",
        ["cart"]
    )

    print("Cart migration records:")
    print(cursor.fetchall())

print("Diagnostic completed.")
