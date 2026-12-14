import os
import django

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "Backend.settings")
django.setup()

from django.db import connection

with connection.cursor() as cursor:
    cursor.execute("SET statement_timeout = 10000")

    cursor.execute("""
        SELECT
            pid,
            application_name,
            state,
            wait_event_type,
            wait_event,
            now() - query_start AS running_for,
            pg_blocking_pids(pid) AS blocked_by,
            LEFT(query, 300)
        FROM pg_stat_activity
        WHERE datname = current_database()
        ORDER BY query_start DESC NULLS LAST
    """)

    for row in cursor.fetchall():
        print("\n", row)
