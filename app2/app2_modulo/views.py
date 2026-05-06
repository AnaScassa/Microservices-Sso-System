from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework_simplejwt.authentication import JWTAuthentication, JWTStatelessUserAuthentication

class DashboardView(APIView):

    authentication_classes = [JWTStatelessUserAuthentication]

    def get(self, request):

        return Response({
            "usuario": request.user.username
        })