from django.db import models
from django.contrib.auth.models import User
from django.conf import settings

class Tag(models.Model):
    name = models.CharField(max_length=20)
    metadata = models.CharField(max_length=20)
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)

    def __str__(self):
        return self.name

class Expense(models.Model):
    amount = models.IntegerField()
    tag = models.ForeignKey(Tag, on_delete=models.DO_NOTHING)
    date = models.DateTimeField(auto_now_add=True)
    paid_to = models.CharField(max_length=20)
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)

    def __str__(self):
        return f"{self.user.username} - {self.amount} - {self.tag.name}"

