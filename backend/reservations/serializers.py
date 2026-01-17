from rest_framework import serializers
from .models import Reservation
from trainings.serializers import TrainingSerializer

class ReservationSerializer(serializers.ModelSerializer):
    training = TrainingSerializer(read_only=True)
    training_id = serializers.PrimaryKeyRelatedField(
        queryset=Reservation._meta.get_field("training").remote_field.model.objects.all(),
        write_only=True,
        source="training"
    )

    class Meta:
        model = Reservation
        fields = ["id", "training", "training_id", "created_at"]