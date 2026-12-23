import requests
from django.shortcuts import render, redirect
from django.contrib import messages

NODE_API_URL = 'http://localhost:5000/api'

def register_view(request):
    if request.method == 'POST':
        name = request.POST.get('name')
        email = request.POST.get('email')
        password = request.POST.get('password')

        if not name or not email or not password:
            messages.error(request, 'Please provide all fields.')
            return render(request, 'analyzer_app/register.html')

        try:
            response = requests.post(f'{NODE_API_URL}/auth/register', json={
                'name': name,
                'email': email,
                'password': password
            })
            result = response.json()

            if result.get('success'):
                messages.success(request, 'Registration successful! Please login.')
                return redirect('login')
            else:
                messages.error(request, f"Registration failed: {result.get('error')}")
        except Exception as e:
            messages.error(request, f"Failed to connect to backend: {str(e)}")

    return render(request, 'analyzer_app/register.html')

def login_view(request):
    if request.method == 'POST':
        email = request.POST.get('email')
        password = request.POST.get('password')

        if not email or not password:
            messages.error(request, 'Please provide email and password.')
            return render(request, 'analyzer_app/login.html')

        try:
            response = requests.post(f'{NODE_API_URL}/auth/login', json={
                'email': email,
                'password': password
            })
            result = response.json()

            if result.get('success'):
                # Store user info in session
                request.session['user_id'] = result.get('userId')
                request.session['user_name'] = result.get('name')
                messages.success(request, 'Logged in successfully!')
                return redirect('home')
            else:
                messages.error(request, f"Login failed: {result.get('error')}")
        except Exception as e:
            messages.error(request, f"Failed to connect to backend: {str(e)}")

    return render(request, 'analyzer_app/login.html')

def logout_view(request):
    request.session.flush()
    messages.success(request, 'Logged out successfully.')
    return redirect('login')
