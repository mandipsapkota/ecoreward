from django.urls import path
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from .views import LeaderboardAPIView, ProfileAPIView, RegisterAPIView, ScoreCreateAPIView, YOLODetectAPIView

urlpatterns = [
    path('register/', RegisterAPIView.as_view(), name='register'),
    path('token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('profile/', ProfileAPIView.as_view(), name='profile'),
    path('leaderboard/', LeaderboardAPIView.as_view(), name='leaderboard'),
    path('scores/', ScoreCreateAPIView.as_view(), name='score_create'),
    path('detect/', YOLODetectAPIView.as_view(), name='yolo_detect'),
]
