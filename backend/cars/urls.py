from django.urls import path
from rest_framework.routers import SimpleRouter

from .views import CarViewSet, EnquiryCreateView, FaqListView, InspectionCreateView

router = SimpleRouter()
router.register('cars', CarViewSet, basename='car')

urlpatterns = [
    path('faqs/', FaqListView.as_view(), name='faq-list'),
    path('inspections/', InspectionCreateView.as_view(), name='inspection-create'),
    path('enquiries/', EnquiryCreateView.as_view(), name='enquiry-create'),
    *router.urls,
]
