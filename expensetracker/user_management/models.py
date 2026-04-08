from django.db import models
from django.contrib.auth.models import User

class Tag(models.Model):
    name=models.CharField(max_length=20)
    metadata=models.CharField(max_length=20)
    user = models.ForeignKey(User,on_delete=models.CASCADE)
    
# Create your models here.
class Expense(models.Model):
    amount = models.IntegerField()
    # tag = models.CharField(max_length=20)
    tag = models.ForeignKey(Tag,on_delete=models.DO_NOTHING)
    date = models.DateTimeField(auto_now_add=True)
    paid_to = models.CharField(max_length=20)
    user = models.ForeignKey(User,on_delete=models.CASCADE)

