from rest_framework import serializers
from .models import Training

class TrainingSerializer(serializers.ModelSerializer):
    available_slots = serializers.SerializerMethodField()

    class Meta:
        model = Training
        fields = [
            'id',
            'title',
            'trainer_name',
            'start_time',
            'end_time',
            'max_slots',
            'available_slots',
        ]

    def get_available_slots(self, obj):
        return obj.max_slots - obj.reservations.count()