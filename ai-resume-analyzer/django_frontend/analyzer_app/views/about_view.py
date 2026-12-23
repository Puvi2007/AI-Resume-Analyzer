from django.shortcuts import render

def about(request):
    return render(request, 'analyzer_app/about.html')
