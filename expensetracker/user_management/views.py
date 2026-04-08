from rest_framework import generics,permissions
from .serializers import UserSerializer,ExpenseSerializer,TagSerializer
from .models import Expense, Tag

class UserView(generics.CreateAPIView):
    serializer_class = UserSerializer
    permission_classes = [permissions.AllowAny]

class ExpenseView(generics.ListCreateAPIView):
    serializer_class = ExpenseSerializer
    permission_classes =[permissions.IsAuthenticated]
    
    def get_queryset(self):

        return Expense.objects.filter(user=self.request.user)

class TagView(generics.ListCreateAPIView):
    serializer_class = TagSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Tag.objects.filter(user=self.request.user)