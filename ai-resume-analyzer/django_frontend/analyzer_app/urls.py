from django.urls import path
from .views.home_view import home
from .views.upload_view import upload_resume
from .views.result_view import results
from .views.history_view import history
from .views.about_view import about
from .views.auth_views import login_view, register_view, logout_view

urlpatterns = [
    path('', home, name='home'),
    path('login/', login_view, name='login'),
    path('register/', register_view, name='register'),
    path('logout/', logout_view, name='logout'),
    path('upload/', upload_resume, name='upload'),
    path('results/<str:resume_id>/', results, name='results'),
    path('history/', history, name='history'),
    path('about/', about, name='about'),
]
