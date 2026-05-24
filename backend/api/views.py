from pathlib import Path
from django.contrib.auth.models import User
from django.conf import settings
from rest_framework import generics, permissions, status
from rest_framework.parsers import MultiPartParser, FormParser
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework_simplejwt.tokens import RefreshToken
from ultralytics import YOLO
from .models import Score
from .serializers import RegisterSerializer, ScoreSerializer, UserSerializer

MODEL_PATH = Path(settings.BASE_DIR) / 'yolov8n.pt'
MODEL = None

try:
    MODEL = YOLO('yolov8n.pt')
except Exception:
    MODEL = None


def get_tokens_for_user(user):
    refresh = RefreshToken.for_user(user)
    return {
        'refresh': str(refresh),
        'access': str(refresh.access_token),
    }


class RegisterAPIView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = RegisterSerializer
    permission_classes = [permissions.AllowAny]


class ProfileAPIView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        serializer = UserSerializer(request.user)
        return Response(serializer.data)


class LeaderboardAPIView(generics.ListAPIView):
    queryset = Score.objects.select_related('user').order_by('-points', 'created_at')[:20]
    serializer_class = ScoreSerializer
    permission_classes = [permissions.AllowAny]


class ScoreCreateAPIView(generics.CreateAPIView):
    queryset = Score.objects.all()
    serializer_class = ScoreSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class YOLODetectAPIView(APIView):
    permission_classes = [permissions.IsAuthenticated]
    parser_classes = [MultiPartParser, FormParser]

    def post(self, request):
        if MODEL is None:
            return Response(
                {'detail': 'YOLO model unavailable. Install ultralytics and download yolov8n.pt.'},
                status=status.HTTP_503_SERVICE_UNAVAILABLE,
            )

        image_file = request.data.get('image')
        if image_file is None:
            return Response({'detail': 'Image file is required.'}, status=status.HTTP_400_BAD_REQUEST)

        results = MODEL(image_file.read())
        detections = []
        for result in results:
            for box in result.boxes:
                detections.append({
                    'class_id': int(box.cls[0]),
                    'label': result.names[int(box.cls[0])],
                    'confidence': float(box.conf[0]),
                    'xyxy': [float(x) for x in box.xyxy[0]],
                })

        return Response({'detections': detections})
