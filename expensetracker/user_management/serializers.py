from rest_framework import serializers
from django.contrib.auth.models import User
from .models import Expense,Tag

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model=User
        fields = ["id","username","email","password"]

    def create(self,validated_data):
        user = User(**validated_data)
        user.set_password(validated_data['password'])
        user.save()
        return user

class ExpenseSerializer(serializers.ModelSerializer):
    tag = serializers.PrimaryKeyRelatedField(queryset=Tag.objects.all())
    tag_name = serializers.CharField(source='tag.name', read_only=True)
    
    class Meta:
        model = Expense
        fields = ['id', 'amount', 'tag', 'tag_name', 'date', 'paid_to', 'user']
        read_only_fields = ['user']
        
    def create(self, validated_data):
        validated_data['user'] = self.context['request'].user
        return super().create(validated_data)
    
class TagSerializer(serializers.ModelSerializer):
    class Meta:
        model = Tag
        fields = '__all__'
        read_only_fields=['user']

    def create(self,validated_data):
        validated_data['user']=self.context['request'].user
        return super().create(validated_data)