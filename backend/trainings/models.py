from django.db import models

class Training(models.Model):
    title = models.CharField(max_length=100)
    trainer_name = models.CharField(max_length=100)
    start_time = models.DateTimeField()
    end_time = models.DateTimeField()
    max_slots = models.PositiveIntegerField(default=1)

    def __str__(self):
        return f"{self.title} ({self.start_time})"
