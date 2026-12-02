from django.db.models import Q
from rest_framework import generics, viewsets
from rest_framework.throttling import ScopedRateThrottle

from .models import Car, Enquiry, Faq, Inspection
from .notifications import notify_team
from .serializers import CarSerializer, EnquirySerializer, FaqSerializer, InspectionSerializer

ORDERINGS = {'price', '-price', 'year', '-year'}


def to_int(value):
    try:
        return int(value)
    except (TypeError, ValueError):
        return None


class CarViewSet(viewsets.ReadOnlyModelViewSet):
    """
    GET /api/cars/            list, with optional filters:
        condition, body, make, model, year_min, max_price, q (search),
        featured=1, new=1, ordering=price|-price|year|-year
    GET /api/cars/<slug>/     one car
    """

    serializer_class = CarSerializer
    lookup_field = 'slug'
    pagination_class = None  # A dealer lot is small. Add pagination if it grows past a few hundred cars.

    def get_queryset(self):
        queryset = Car.objects.prefetch_related('photos')
        params = self.request.query_params

        for field in ('condition', 'body'):
            if params.get(field):
                queryset = queryset.filter(**{field: params[field]})
        for field in ('make', 'model'):
            if params.get(field):
                queryset = queryset.filter(**{f'{field}__iexact': params[field]})

        if to_int(params.get('year_min')) is not None:
            queryset = queryset.filter(year__gte=to_int(params['year_min']))
        if to_int(params.get('max_price')) is not None:
            queryset = queryset.filter(price__lte=to_int(params['max_price']))

        search = params.get('q', '').strip()
        if search:
            queryset = queryset.filter(
                Q(make__icontains=search)
                | Q(model__icontains=search)
                | Q(trim__icontains=search)
                | Q(colour__icontains=search)
            )

        if params.get('featured') == '1':
            queryset = queryset.filter(is_featured=True)
        if params.get('new') == '1':
            queryset = queryset.filter(is_new=True)

        if params.get('ordering') in ORDERINGS:
            queryset = queryset.order_by(params['ordering'], 'display_order')

        return queryset


class FaqListView(generics.ListAPIView):
    """GET /api/faqs/ lists the published questions."""

    serializer_class = FaqSerializer
    pagination_class = None
    queryset = Faq.objects.filter(is_published=True)


class InspectionCreateView(generics.CreateAPIView):
    """POST /api/inspections/ saves an inspection booking and emails the team."""

    serializer_class = InspectionSerializer
    queryset = Inspection.objects.all()
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = 'forms'

    def perform_create(self, serializer):
        booking = serializer.save()
        notify_team(
            f'New inspection booking: {booking.name}',
            [
                f'Car: {booking.car or "Not decided yet"}',
                f'Name: {booking.name}',
                f'Phone: {booking.phone}',
                f'Date: {booking.date}',
                f'Time: {booking.time:%H:%M}',
                f'Location: {booking.location}',
                f'Note: {booking.note}',
            ],
        )


class EnquiryCreateView(generics.CreateAPIView):
    """POST /api/enquiries/ saves a sell, trade-in or general enquiry and emails the team."""

    serializer_class = EnquirySerializer
    queryset = Enquiry.objects.all()
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = 'forms'

    def perform_create(self, serializer):
        enquiry = serializer.save()
        notify_team(
            f'New enquiry: {enquiry.kind} ({enquiry.name})',
            [
                f'Request: {enquiry.kind}',
                f'Name: {enquiry.name}',
                f'Phone: {enquiry.phone}',
                f'Car: {enquiry.car_text}',
                f'Details: {enquiry.details}',
            ],
        )
