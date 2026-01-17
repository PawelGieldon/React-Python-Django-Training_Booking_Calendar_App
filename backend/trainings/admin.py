from django.contrib import admin
from .models import Training

@admin.register(Training)
class TrainingAdmin(admin.ModelAdmin):
    list_display = ('title', 'trainer_name', 'start_time', 'end_time', 'max_slots')
    list_filter = ('trainer_name',)
