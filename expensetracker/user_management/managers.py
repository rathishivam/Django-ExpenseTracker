from django.contrib.auth.models import UserManager
from django.core.mail import send_mail
from django.template.loader import render_to_string
from django.utils.html import strip_tags
from django.conf import settings
from django.urls import reverse


class CustomUserManager(UserManager):
    """
    Custom user manager with email sending capabilities
    """

    def create_user(self, username, email=None, password=None, **extra_fields):
        """
        Create and save a user with the given username, email, and password.
        """
        if not email:
            raise ValueError('The Email field must be set')
        email = self.normalize_email(email)
        user = self.model(username=username, email=email, **extra_fields)
        user.set_password(password)
        user.save(using=self._db)
        return user

    def send_activation_email(self, user, request=None):
        """
        Send account activation email to user
        """
        # Generate activation token (you might want to use django-allauth or custom tokens)
        # For now, we'll create a simple activation link
        activation_url = self._get_activation_url(user, request)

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

    def send_password_reset_email(self, user, reset_url):
        """
        Send password reset email to user
        """
        subject = 'ExpenseTracker - Password Reset Request'
        html_message = render_to_string('user_management/email/password_reset.html', {
            'user': user,
            'reset_url': reset_url,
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

    def _get_activation_url(self, user, request=None):
        """
        Generate activation URL for user
        """
        # This is a placeholder - you should implement proper token-based activation
        if request:
            return request.build_absolute_uri(
                reverse('user_management:activate', kwargs={'user_id': user.pk})
            )
        return f"http://localhost:8000/auth/activate/{user.pk}/"