from rest_framework import serializers
from django.contrib.auth.models import User
from django.contrib.auth.password_validation import validate_password
from django.core.mail import send_mail
from django.template.loader import render_to_string
from django.utils.html import strip_tags
from django.conf import settings
from .models import Expense, Tag

class UserSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, required=True, validators=[validate_password])
    password_confirm = serializers.CharField(write_only=True, required=True)

    class Meta:
        model = User
        fields = ["id", "username", "email", "password", "password_confirm"]
        extra_kwargs = {
            'password': {'write_only': True}
        }

    def validate(self, attrs):
        if attrs['password'] != attrs['password_confirm']:
            raise serializers.ValidationError({"password": "Password fields didn't match."})
        return attrs

    def validate_password(self, value):
        validate_password(value)
        return value

    def create(self, validated_data):
        validated_data.pop('password_confirm')
        user = User.objects.create_user(**validated_data)

        # Send activation email
        try:
            self._send_activation_email(user)
        except Exception as e:
            # Log the error but don't fail registration
            print(f"Failed to send activation email: {e}")

        return user

    def _send_activation_email(self, user):
        """
        Send account activation email to user
        """
        # Generate activation URL (simplified for demo)
        activation_url = f"{settings.FRONTEND_URL}/activate/{user.pk}/"

        subject = 'Welcome to ExpenseTracker - Please activate your account'
        html_message = render_to_string('user_management/email/account_activation.html', {
            'user': user,
            'activation_url': activation_url,
        })
        plain_message = strip_tags(html_message)

        send_mail(
            subject,
            plain_message,
            settings.DEFAULT_FROM_EMAIL,
            [user.email],
            html_message=html_message,
            fail_silently=False,
        )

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