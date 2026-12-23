import requests
from django.shortcuts import render, redirect
from django.contrib import messages

def upload_resume(request):
    user_id = request.session.get('user_id')
    user_name = request.session.get('user_name', 'User')

    if not user_id:
        messages.error(request, 'You must be logged in to upload a resume.')
        return redirect('login')

    if request.method == 'POST':
        job_description = request.POST.get('job_description')
        resume_file = request.FILES.get('resume')

        if not resume_file or not job_description:
            messages.error(request, 'Please provide both a resume and a job description.')
            return render(request, 'analyzer_app/upload.html')

        try:
            # 1. Upload file to get extracted text
            upload_url = 'http://localhost:5000/api/upload'
            files = {'resume': (resume_file.name, resume_file.read(), resume_file.content_type)}
            upload_response = requests.post(upload_url, files=files)
            upload_result = upload_response.json()

            if not upload_result.get('success'):
                messages.error(request, f"Error extracting text: {upload_result.get('error')}")
                return render(request, 'analyzer_app/upload.html')
            
            resume_text = upload_result.get('resumeText')

            # 2. Analyze the extracted text against the job description
            analyze_url = 'http://localhost:5000/api/analyze'
            analyze_data = {
                'userId': user_id,
                'name': user_name,
                'resumeText': resume_text,
                'jobDescription': job_description
            }
            analyze_response = requests.post(analyze_url, json=analyze_data)
            analyze_result = analyze_response.json()

            if analyze_result.get('success'):
                # Save the current result in session so we can display it directly on the results page
                request.session['last_result'] = analyze_result
                # We also have the resumeId if we wanted to fetch it, but session is easier here
                return redirect('results', resume_id=analyze_result.get('resumeId'))
            else:
                messages.error(request, f"Error analyzing resume: {analyze_result.get('error')}")

        except Exception as e:
            messages.error(request, f"Failed to connect to backend: {str(e)}")
            
    return render(request, 'analyzer_app/upload.html')
