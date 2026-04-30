from django.urls import path
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from .views import (
    UserView, LoginView, PasswordResetRequestView, PasswordResetConfirmView,
    AccountActivationView, ExpenseView, TagView
)

app_name = 'user_management'

urlpatterns = [
    # Authentication endpoints
    path('api/token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('api/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),

    # User management endpoints
    path('api/auth/signup/', UserView.as_view(), name='signup'),
    path('api/auth/login/', LoginView.as_view(), name='login'),
    path('api/auth/password-reset/', PasswordResetRequestView.as_view(), name='password_reset_request'),
    path('api/auth/password-reset/<str:uidb64>/<str:token>/', PasswordResetConfirmView.as_view(), name='password_reset_confirm'),
    path('api/auth/activate/<int:user_id>/', AccountActivationView.as_view(), name='activate'),

    # Business logic endpoints
    path('api/expenses/', ExpenseView.as_view(), name='expenses'),
    path('api/tags/', TagView.as_view(), name='tags'),
]