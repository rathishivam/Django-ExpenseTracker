from django.urls import path
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from .views import UserView,ExpenseView,TagView

urlpatterns = [
    path('api/token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('api/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('api/v1/auth/signup/', UserView.as_view(), name='user'),
    path('api/expenses/', ExpenseView.as_view(), name='expenses'),
    path('api/tags/', TagView.as_view(), name='tags'),
]