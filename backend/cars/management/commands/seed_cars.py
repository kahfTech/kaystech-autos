import json
from pathlib import Path

from django.core.management.base import BaseCommand
from django.db import transaction

from cars.models import Car, CarPhoto, Faq

SEED_DIR = Path(__file__).resolve().parents[2] / 'seed'


class Command(BaseCommand):
    help = 'Loads the sample cars and the FAQ answers from cars/seed. Existing cars are left alone.'

    def add_arguments(self, parser):
        parser.add_argument(
            '--overwrite',
            action='store_true',
            help='Reset cars that already exist to the sample values. Your edits to them are lost.',
        )

    @transaction.atomic
    def handle(self, *args, **options):
        cars = json.loads((SEED_DIR / 'cars.json').read_text(encoding='utf-8'))
        faqs = json.loads((SEED_DIR / 'faqs.json').read_text(encoding='utf-8'))
        added = skipped = 0

        for item in cars:
            fields = {
                'make': item['make'],
                'model': item['model'],
                'trim': item['trim'],
                'year': item['year'],
                'condition': item['condition'],
                'body': item['body'],
                'price': item['price'],
                'mileage': item['mileage'],
                'transmission': item['transmission'],
                'fuel': item['fuel'],
                'colour': item['colour'],
                'paint_hex': item['paint'],
                'location': item['location'],
                'description': item['notes'],
                'status': Car.Status.SOLD if item['sold'] else Car.Status.AVAILABLE,
                'is_featured': item['featured'],
                'is_new': item['isNew'],
                'is_sample': item['sample'],
                'display_order': item['order'],
            }
            exists = Car.objects.filter(slug=item['id']).exists()
            if exists and not options['overwrite']:
                skipped += 1
                continue

            car, _ = Car.objects.update_or_create(slug=item['id'], defaults=fields)
            car.photos.all().delete()
            for position, path in enumerate(item['photos']):
                CarPhoto.objects.create(car=car, image_url=path, position=position)
            added += 1

        if not Faq.objects.exists():
            for item in faqs:
                Faq.objects.create(question=item['question'], answer=item['answer'], position=item['order'])

        self.stdout.write(self.style.SUCCESS(f'Cars added or reset: {added}. Cars left alone: {skipped}.'))
