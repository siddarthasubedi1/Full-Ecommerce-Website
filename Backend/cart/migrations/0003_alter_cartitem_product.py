from django.db import migrations


class Migration(migrations.Migration):

    dependencies = [
        ('cart', '0002_remove_cartitem_unique_cart_product_cartitem_product_and_more'),
        ('product_app', '0002_product_is_active_product_stock'),
    ]

    operations = []