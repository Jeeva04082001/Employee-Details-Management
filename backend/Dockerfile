# 1. Base image
FROM python:3.10

# 2. Set working directory
WORKDIR /app

# 3. Copy requirements
COPY requirements.txt .

# 4. Install dependencies
RUN pip install --no-cache-dir -r requirements.txt

# 5. Copy project files
COPY . .

# 6. Expose Django port
EXPOSE 8000

# 7. Run Django server
CMD ["python", "manage.py", "runserver", "0.0.0.0:8000"]