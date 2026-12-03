from django.contrib import admin

from .models import Car, CarPhoto, Enquiry, Faq, Inspection

admin.site.site_header = 'Kaystech Autos admin'
admin.site.site_title = 'Kaystech Autos admin'
admin.site.index_title = 'Manage cars, bookings and enquiries'


class CarPhotoInline(admin.TabularInline):
    model = CarPhoto
    extra = 3
    fields = ('image', 'image_url', 'position')


@admin.register(Car)
class CarAdmin(admin.ModelAdmin):
    list_display = ('title', 'condition', 'price', 'status', 'is_featured', 'is_new', 'is_sample')
    list_editable = ('price', 'status', 'is_featured', 'is_new')
    list_filter = ('condition', 'body', 'status', 'is_featured', 'is_new', 'is_sample')
    search_fields = ('make', 'model', 'trim', 'slug', 'colour')
    prepopulated_fields = {'slug': ('make', 'model', 'year')}
    inlines = [CarPhotoInline]
    actions = ['mark_sold', 'mark_available']
    fieldsets = (
        ('Car', {'fields': ('make', 'model', 'trim', 'year', 'slug')}),
        ('Details', {'fields': ('condition', 'body', 'transmission', 'fuel', 'mileage', 'colour', 'paint_hex', 'location', 'description')}),
        ('Price and availability', {'fields': ('price', 'status')}),
        ('Where it shows on the website', {'fields': ('is_featured', 'is_new', 'display_order', 'is_sample')}),
    )

    @admin.display(description='Car', ordering='year')
    def title(self, car):
        return car.title

    @admin.action(description='Mark selected cars as sold')
    def mark_sold(self, request, queryset):
        queryset.update(status=Car.Status.SOLD)

    @admin.action(description='Mark selected cars as available')
    def mark_available(self, request, queryset):
        queryset.update(status=Car.Status.AVAILABLE)


@admin.register(Inspection)
class InspectionAdmin(admin.ModelAdmin):
    list_display = ('name', 'phone', 'email', 'car', 'date', 'time', 'location', 'status', 'created_at')   # Inspection
    list_editable = ('status',)
    list_filter = ('status', 'location')
    search_fields = ('name', 'phone', 'email', 'car__make', 'car__model')                                  # Inspection
    date_hierarchy = 'date'
    readonly_fields = ('created_at',)


@admin.register(Enquiry)
class EnquiryAdmin(admin.ModelAdmin):
    list_display = ('name', 'phone', 'email', 'kind', 'car_text', 'status', 'created_at')                  # Enquiry
    list_editable = ('status',)
    list_filter = ('status', 'kind')
    search_fields = ('name', 'phone', 'email', 'car_text', 'details')                                      # Enquiry
    readonly_fields = ('created_at',)


@admin.register(Faq)
class FaqAdmin(admin.ModelAdmin):
    list_display = ('question', 'position', 'is_published')
    list_editable = ('position', 'is_published')
