from django.urls import path
from app2_modulo.views import DashboardView

urlpatterns = [
    path('dashboard/', DashboardView.as_view()),
]