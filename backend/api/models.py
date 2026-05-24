from django.conf import settings
from django.db import models


class Score(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    points = models.IntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-points', 'created_at']

    def __str__(self):
        return f'{self.user.username}: {self.points}'
