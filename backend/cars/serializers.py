import re

from django.utils import timezone
from rest_framework import serializers

from .models import Car, Enquiry, Faq, Inspection


class CarSerializer(serializers.ModelSerializer):
    """Sends each car in exactly the shape the website uses (see frontend/src/data/cars.json)."""

    id = serializers.CharField(source='slug', read_only=True)
    paint = serializers.CharField(source='paint_hex', read_only=True)
    notes = serializers.CharField(source='description', read_only=True)
    sample = serializers.BooleanField(source='is_sample', read_only=True)
    featured = serializers.BooleanField(source='is_featured', read_only=True)
    isNew = serializers.BooleanField(source='is_new', read_only=True)
    sold = serializers.SerializerMethodField()
    photos = serializers.SerializerMethodField()

    class Meta:
        model = Car
        fields = [
            'id', 'make', 'model', 'trim', 'year', 'condition', 'body', 'price', 'mileage',
            'transmission', 'fuel', 'colour', 'paint', 'location', 'notes', 'photos',
            'sold', 'sample', 'featured', 'isNew',
        ]
        read_only_fields = fields

    def get_sold(self, car):
        return car.status == Car.Status.SOLD

    def get_photos(self, car):
        request = self.context.get('request')
        # photos.all() uses the prefetch from the view, so this does not query once per car.
        return [url for url in (photo.url(request) for photo in car.photos.all()) if url]


class FaqSerializer(serializers.ModelSerializer):
    class Meta:
        model = Faq
        fields = ['question', 'answer']


def clean_phone(value):
    digits = re.sub(r'\D', '', value)
    if not 7 <= len(digits) <= 15:
        raise serializers.ValidationError('Enter a phone number with 7 to 15 digits.')
    return value.strip()


class InspectionSerializer(serializers.ModelSerializer):
    car = serializers.SlugRelatedField(
        slug_field='slug', queryset=Car.objects.all(), required=False, allow_null=True
    )

    class Meta:
        model = Inspection
        fields = ['car', 'name', 'phone', 'email', 'date', 'time', 'location', 'note']
        extra_kwargs = {'email': {'required': True, 'allow_blank': False}}

    def validate_phone(self, value):
        return clean_phone(value)

    def validate_date(self, value):
        if value < timezone.localdate():
            raise serializers.ValidationError('Pick today or a later date.')
        return value


class EnquirySerializer(serializers.ModelSerializer):
    class Meta:
        model = Enquiry
        fields = ['kind', 'name', 'phone', 'email', 'car_text', 'details']
        extra_kwargs = {'email': {'required': True, 'allow_blank': False}}

    def validate_phone(self, value):
        return clean_phone(value)
