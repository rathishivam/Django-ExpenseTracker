from django.apps import AppConfig
from django.conf import settings


class UserManagementConfig(AppConfig):
    name = 'user_management'

    def ready(self):
        # Import and configure user management settings
        self.configure_user_management()


    def configure_user_management(self):
        """
        Configure user management specific settings
        """
        # Email settings for user management
        settings.EMAIL_BACKEND = getattr(settings, 'USER_MANAGEMENT_EMAIL_BACKEND',
                                       'django.core.mail.backends.smtp.EmailBackend')
        settings.EMAIL_HOST = getattr(settings, 'USER_MANAGEMENT_EMAIL_HOST', 'smtp.gmail.com')
        settings.EMAIL_PORT = getattr(settings, 'USER_MANAGEMENT_EMAIL_PORT', 587)
        settings.EMAIL_USE_TLS = getattr(settings, 'USER_MANAGEMENT_EMAIL_USE_TLS', True)
        settings.EMAIL_HOST_USER = getattr(settings, 'USER_MANAGEMENT_EMAIL_HOST_USER',
                                         'aws2.shivamrathi011@gmail.com')
        settings.EMAIL_HOST_PASSWORD = getattr(settings, 'USER_MANAGEMENT_EMAIL_HOST_PASSWORD',
                                             'tkqeakjntfoxihfg')
        settings.DEFAULT_FROM_EMAIL = getattr(settings, 'USER_MANAGEMENT_DEFAULT_FROM_EMAIL',
                                             'aws2.shivamrathi011@gmail.com')

        # Password validation settings
        settings.AUTH_PASSWORD_VALIDATORS = getattr(settings, 'USER_MANAGEMENT_PASSWORD_VALIDATORS', [
            {
                "NAME": "django.contrib.auth.password_validation.UserAttributeSimilarityValidator",
            },
            {
                "NAME": "django.contrib.auth.password_validation.MinimumLengthValidator",
                "OPTIONS": {"min_length": 10},
            },
            {
                "NAME": "django.contrib.auth.password_validation.CommonPasswordValidator",
            },
            {
                "NAME": "django.contrib.auth.password_validation.NumericPasswordValidator",
            },
        ])

        # Template directories for user management
        if not hasattr(settings, 'TEMPLATES') or not settings.TEMPLATES:
            settings.TEMPLATES = [{
                'BACKEND': 'django.template.backends.django.DjangoTemplates',
                'DIRS': [],
                'APP_DIRS': True,
                'OPTIONS': {
                    'context_processors': [
                        'django.template.context_processors.request',
                        'django.contrib.auth.context_processors.auth',
                        'django.contrib.messages.context_processors.messages',
                    ],
                },
            }]

        # Add user_management templates directory
        import os
        template_dir = os.path.join(os.path.dirname(__file__), 'templates')
        if template_dir not in settings.TEMPLATES[0]['DIRS']:
            settings.TEMPLATES[0]['DIRS'].append(template_dir)
