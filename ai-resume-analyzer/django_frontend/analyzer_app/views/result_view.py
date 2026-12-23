import requests
from django.shortcuts import render, redirect
from django.contrib import messages

def results(request, resume_id):
    user_id = request.session.get('user_id')
    if not user_id:
        messages.error(request, 'You must be logged in to view results.')
        return redirect('login')

    # First check if we just analyzed it (it's in the session)
    recent_result = request.session.get('last_result')
    if recent_result and str(recent_result.get('resumeId')) == str(resume_id):
        return render(request, 'analyzer_app/result.html', {'resume': recent_result})

    # Otherwise, fetch from history
    resume = None
    try:
        url = f'http://localhost:5000/api/history/{user_id}'
        response = requests.get(url)
        result = response.json()
        if result.get('success'):
            resumes = result.get('resumes')
            # Find the specific resume
            for r in resumes:
                if str(r.get('id')) == str(resume_id):
                    resume = r
                    break
            
            if not resume:
                messages.error(request, "Resume result not found.")
        else:
            messages.error(request, f"Error from backend: {result.get('error')}")
    except Exception as e:
        messages.error(request, f"Failed to connect to backend: {str(e)}")
    return render(request, 'analyzer_app/result.html', {'resume': resume})