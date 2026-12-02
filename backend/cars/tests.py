from datetime import timedelta

from django.core import mail
from django.core.cache import cache
from django.test import override_settings
from django.utils import timezone
from rest_framework.test import APITestCase

from .models import Car, CarPhoto, Enquiry, Faq, Inspection


def make_car(**changes):
    values = {
        'slug': 'camry-2013',
        'make': 'Toyota',
        'model': 'Camry',
        'trim': 'SE',
        'year': 2013,
        'condition': Car.Condition.TOKUNBO,
        'body': Car.Body.SEDAN,
        'price': 11500000,
        'mileage': 78000,
        'colour': 'Red',
    }
    values.update(changes)
    return Car.objects.create(**values)


@override_settings(SECURE_SSL_REDIRECT=False)
class CarApiTests(APITestCase):
    def setUp(self):
        cache.clear()
        self.camry = make_car()
        self.gle = make_car(
            slug='gle-2024', make='Mercedes-Benz', model='GLE 450', trim='', year=2024,
            body=Car.Body.SUV, price=148000000, mileage=12000, colour='Grey', is_featured=True,
        )
        self.sold = make_car(
            slug='accord-2014', make='Honda', model='Accord', year=2014,
            condition=Car.Condition.NIGERIAN, price=9800000, status=Car.Status.SOLD, is_new=True,
        )

    def ids(self, query='', keep_order=False):
        response = self.client.get(f'/api/cars/{query}')
        self.assertEqual(response.status_code, 200)
        found = [car['id'] for car in response.json()]
        return found if keep_order else sorted(found)

    def test_list_uses_the_shape_the_website_expects(self):
        response = self.client.get('/api/cars/')
        self.assertEqual(response.status_code, 200)
        car = next(item for item in response.json() if item['id'] == 'camry-2013')
        self.assertEqual(car['make'], 'Toyota')
        self.assertEqual(car['price'], 11500000)
        self.assertIs(car['sold'], False)
        self.assertEqual(car['photos'], [])
        for key in ('paint', 'notes', 'sample', 'featured', 'isNew', 'location', 'transmission', 'fuel'):
            self.assertIn(key, car)

    def test_sold_cars_are_marked_sold(self):
        cars = {car['id']: car for car in self.client.get('/api/cars/').json()}
        self.assertIs(cars['accord-2014']['sold'], True)

    def test_filters(self):
        self.assertEqual(self.ids('?max_price=12000000'), ['accord-2014', 'camry-2013'])
        self.assertEqual(self.ids('?condition=Nigerian%20used'), ['accord-2014'])
        self.assertEqual(self.ids('?make=toyota'), ['camry-2013'])
        self.assertEqual(self.ids('?year_min=2020'), ['gle-2024'])
        self.assertEqual(self.ids('?body=SUV'), ['gle-2024'])
        self.assertEqual(self.ids('?featured=1'), ['gle-2024'])
        self.assertEqual(self.ids('?new=1'), ['accord-2014'])
        self.assertEqual(self.ids('?q=mercedes'), ['gle-2024'])

    def test_bad_filter_values_are_ignored(self):
        self.assertEqual(len(self.ids('?max_price=abc&year_min=')), 3)

    def test_ordering(self):
        self.assertEqual(self.ids('?ordering=-price', keep_order=True)[0], 'gle-2024')
        self.assertEqual(self.ids('?ordering=price', keep_order=True)[0], 'accord-2014')

    def test_detail_by_slug(self):
        response = self.client.get('/api/cars/gle-2024/')
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()['model'], 'GLE 450')
        self.assertEqual(self.client.get('/api/cars/nope/').status_code, 404)

    def test_photos_come_back_in_order(self):
        CarPhoto.objects.create(car=self.camry, image_url='cars/second.jpg', position=2)
        CarPhoto.objects.create(car=self.camry, image_url='https://res.cloudinary.com/demo/first.jpg', position=1)
        response = self.client.get('/api/cars/camry-2013/')
        self.assertEqual(
            response.json()['photos'],
            ['https://res.cloudinary.com/demo/first.jpg', 'cars/second.jpg'],
        )

    def test_api_is_read_only_for_cars(self):
        response = self.client.post('/api/cars/', {'make': 'Fake'}, format='json')
        self.assertEqual(response.status_code, 405)


@override_settings(SECURE_SSL_REDIRECT=False)
class FormApiTests(APITestCase):
    def setUp(self):
        cache.clear()
        self.car = make_car()
        self.tomorrow = (timezone.localdate() + timedelta(days=1)).isoformat()

    def booking(self, **changes):
        data = {
            'car': 'camry-2013', 'name': 'Ada Obi', 'phone': '0803 000 0000',
            'date': self.tomorrow, 'time': '11:00', 'location': 'Ilupeju Street', 'note': '',
        }
        data.update(changes)
        return data

    def test_inspection_is_saved_and_the_team_is_emailed(self):
        response = self.client.post('/api/inspections/', self.booking(), format='json')
        self.assertEqual(response.status_code, 201)
        saved = Inspection.objects.get()
        self.assertEqual(saved.car, self.car)
        self.assertEqual(saved.status, Inspection.Status.NEW)
        self.assertEqual(len(mail.outbox), 1)
        self.assertIn('Ada Obi', mail.outbox[0].subject)

    def test_inspection_works_without_a_car(self):
        response = self.client.post('/api/inspections/', self.booking(car=None), format='json')
        self.assertEqual(response.status_code, 201)
        self.assertIsNone(Inspection.objects.get().car)

    def test_inspection_rejects_a_past_date(self):
        yesterday = (timezone.localdate() - timedelta(days=1)).isoformat()
        response = self.client.post('/api/inspections/', self.booking(date=yesterday), format='json')
        self.assertEqual(response.status_code, 400)
        self.assertIn('date', response.json())
        self.assertEqual(Inspection.objects.count(), 0)

    def test_inspection_rejects_an_unknown_car_and_a_bad_phone(self):
        self.assertEqual(self.client.post('/api/inspections/', self.booking(car='nope'), format='json').status_code, 400)
        self.assertEqual(self.client.post('/api/inspections/', self.booking(phone='12'), format='json').status_code, 400)

    def test_enquiry_is_saved(self):
        response = self.client.post(
            '/api/enquiries/',
            {'kind': 'Sell my car', 'name': 'Ada', 'phone': '08030000000', 'car_text': '2012 Camry', 'details': 'Clean car'},
            format='json',
        )
        self.assertEqual(response.status_code, 201)
        self.assertEqual(Enquiry.objects.get().kind, 'Sell my car')
        self.assertEqual(len(mail.outbox), 1)

    def test_enquiry_needs_details(self):
        response = self.client.post('/api/enquiries/', {'name': 'Ada', 'phone': '08030000000'}, format='json')
        self.assertEqual(response.status_code, 400)

    def test_forms_are_rate_limited(self):
        statuses = [
            self.client.post('/api/enquiries/', {'name': 'Ada', 'phone': '08030000000', 'details': 'Hi'}, format='json').status_code
            for _ in range(22)
        ]
        self.assertEqual(statuses[:20], [201] * 20)
        self.assertEqual(statuses[20], 429)


@override_settings(SECURE_SSL_REDIRECT=False)
class FaqApiTests(APITestCase):
    def test_only_published_questions_are_listed(self):
        Faq.objects.create(question='Shown?', answer='Yes.', position=1)
        Faq.objects.create(question='Hidden?', answer='No.', position=2, is_published=False)
        response = self.client.get('/api/faqs/')
        self.assertEqual(response.json(), [{'question': 'Shown?', 'answer': 'Yes.'}])
