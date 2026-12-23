from django.shortcuts import render

def home(request):
    return render(request, 'analyzer_app/home.html')
