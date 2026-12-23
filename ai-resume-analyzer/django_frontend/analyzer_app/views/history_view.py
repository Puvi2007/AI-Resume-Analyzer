import requests
from django.shortcuts import render, redirect
from django.contrib import messages

def history(request):
    user_id = request.session.get('user_id')
    if not user_id:
        messages.error(request, 'You must be logged in to view your history.')
        return redirect('login')

    resumes = []
    try:
        url = f'http://localhost:5000/api/history/{user_id}'
        response = requests.get(url)
        result = response.json()

        if result.get('success'):
            resumes = result.get('resumes')
            for r in resumes:
                r['id'] = r.get('_id')
        else:
            messages.error(request, f"Error from backend: {result.get('error')}")
    except Exception as e:
        messages.error(request, f"Failed to connect to backend: {str(e)}")

    return render(request, 'analyzer_app/history.html', {'resumes': resumes})
