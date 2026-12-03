from django.core.exceptions import ValidationError
from django.core.validators import MaxValueValidator, MinValueValidator
from django.db import models


class Car(models.Model):
    class Condition(models.TextChoices):
        TOKUNBO = 'Tokunbo', 'Tokunbo (UK used)'
        NIGERIAN = 'Nigerian used', 'Nigerian used'
        NEW = 'Brand new', 'Brand new'

    class Body(models.TextChoices):
        SEDAN = 'Sedan', 'Sedan'
        SUV = 'SUV', 'SUV'
        PICKUP = 'Pickup', 'Pickup'
        MINIVAN = 'Minivan', 'Minivan'
        HATCHBACK = 'Hatchback', 'Hatchback'

    class Gearbox(models.TextChoices):
        AUTOMATIC = 'Automatic', 'Automatic'
        MANUAL = 'Manual', 'Manual'

    class Fuel(models.TextChoices):
        PETROL = 'Petrol', 'Petrol'
        DIESEL = 'Diesel', 'Diesel'
        HYBRID = 'Hybrid', 'Hybrid'
        ELECTRIC = 'Electric', 'Electric'

    class Status(models.TextChoices):
        AVAILABLE = 'available', 'Available'
        SOLD = 'sold', 'Sold'

    slug = models.SlugField(
        unique=True,
        help_text='Used in the car\'s web link, for example camry-2013. Lowercase, no spaces.',
    )
    make = models.CharField(max_length=60)
    model = models.CharField(max_length=60)
    trim = models.CharField(max_length=60, blank=True, help_text='For example SE, LE or V6. Optional.')
    year = models.PositiveSmallIntegerField(validators=[MinValueValidator(1980), MaxValueValidator(2100)])
    condition = models.CharField(max_length=20, choices=Condition.choices, default=Condition.TOKUNBO)
    body = models.CharField(max_length=20, choices=Body.choices, default=Body.SEDAN)
    price = models.PositiveBigIntegerField(help_text='In naira. Numbers only, for example 11500000.')
    mileage = models.PositiveIntegerField(default=0, help_text='In kilometres. Use 0 for a brand new car.')
    transmission = models.CharField(max_length=20, choices=Gearbox.choices, default=Gearbox.AUTOMATIC)
    fuel = models.CharField(max_length=20, choices=Fuel.choices, default=Fuel.PETROL)
    colour = models.CharField(max_length=40)
    paint_hex = models.CharField(
        max_length=7,
        default='#aeb7c4',
        help_text='Colour used for the drawing shown until the car has photos, for example #a8232c.',
    )
    location = models.CharField(max_length=120, default='Alagbado, Lagos')
    description = models.TextField(blank=True, help_text='Engine, gearbox, interior, papers and anything a buyer should know.')
    status = models.CharField(max_length=20, choices=Status.choices, default=Status.AVAILABLE)
    is_featured = models.BooleanField(default=False, help_text='Show under "Featured cars" on the home page.')
    is_new = models.BooleanField(default=False, help_text='Show under "New arrivals" on the home page.')
    is_sample = models.BooleanField(default=False, help_text='Example car only. Untick this for a real car.')
    display_order = models.PositiveIntegerField(default=100, help_text='Lower numbers show first.')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['display_order', '-created_at']

    @property
    def title(self):
        return ' '.join(str(part) for part in (self.year, self.make, self.model, self.trim) if part)

    def __str__(self):
        return self.title


class CarPhoto(models.Model):
    car = models.ForeignKey(Car, related_name='photos', on_delete=models.CASCADE)
    image = models.ImageField(upload_to='cars/', blank=True, help_text='Upload a photo from your computer, or')
    image_url = models.CharField(
        max_length=500,
        blank=True,
        help_text='paste a web address (for example a Cloudinary link) instead.',
    )
    position = models.PositiveSmallIntegerField(default=0, help_text='Lower numbers show first. The first photo is the cover.')

    class Meta:
        ordering = ['position', 'id']

    def clean(self):
        if not self.image and not self.image_url:
            raise ValidationError('Add a photo file or a photo web address.')

    def url(self, request=None):
        if self.image:
            return request.build_absolute_uri(self.image.url) if request else self.image.url
        return self.image_url

    def __str__(self):
        return f'Photo {self.position} of {self.car}'


class Inspection(models.Model):
    class Status(models.TextChoices):
        NEW = 'new', 'New'
        CONFIRMED = 'confirmed', 'Confirmed'
        COMPLETED = 'completed', 'Completed'
        CANCELLED = 'cancelled', 'Cancelled'

    car = models.ForeignKey(Car, null=True, blank=True, on_delete=models.SET_NULL, related_name='inspections')
    name = models.CharField(max_length=120)
    phone = models.CharField(max_length=30)
    email = models.EmailField(blank=True)
    date = models.DateField()
    time = models.TimeField()
    location = models.CharField(max_length=120, blank=True)
    note = models.TextField(blank=True)
    status = models.CharField(max_length=20, choices=Status.choices, default=Status.NEW)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f'{self.name}, {self.date} {self.time:%H:%M}'


class Enquiry(models.Model):
    class Status(models.TextChoices):
        NEW = 'new', 'New'
        CONTACTED = 'contacted', 'Contacted'
        CLOSED = 'closed', 'Closed'

    kind = models.CharField(max_length=60, default='Ask a question', help_text='What the visitor wants to do.')
    name = models.CharField(max_length=120)
    phone = models.CharField(max_length=30)
    email = models.EmailField(blank=True)
    car_text = models.CharField(max_length=200, blank=True, verbose_name='Car')
    details = models.TextField()
    status = models.CharField(max_length=20, choices=Status.choices, default=Status.NEW)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']
        verbose_name_plural = 'enquiries'

    def __str__(self):
        return f'{self.kind}: {self.name}'


class Faq(models.Model):
    question = models.CharField(max_length=200)
    answer = models.TextField()
    position = models.PositiveSmallIntegerField(default=100, help_text='Lower numbers show first.')
    is_published = models.BooleanField(default=True)

    class Meta:
        ordering = ['position', 'id']
        verbose_name = 'FAQ'
        verbose_name_plural = 'FAQs'

    def __str__(self):
        return self.question
