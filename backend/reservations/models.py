from django.db import models
from django.contrib.auth.models import User
from trainings.models import Training

class Reservation(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    training = models.ForeignKey(
        Training,
        on_delete=models.CASCADE,
        related_name="reservations"
    )
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('user', 'training')

    def __str__(self):
        return f"{self.user} -> {self.training}"
