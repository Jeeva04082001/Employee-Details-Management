from django.db import models

class Employee(models.Model):
    emp_id = models.CharField(max_length=20,unique=True)
    name = models.CharField(max_length=100)
    contact = models.CharField(max_length=15)
    designation = models.CharField(max_length=100)
    document_type = models.CharField(max_length=50)
    dob = models.DateField()
    join_date = models.DateField()
    class Meta:
        db_table = "Employee"


class EmployeeNote(models.Model):
    employee = models.ForeignKey(
        Employee,
        on_delete=models.CASCADE,
        related_name="notes"
    )
    text = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    class Meta:
        db_table = "EmployeeNote"

class EmployeeDocument(models.Model):
    employee = models.ForeignKey(
        Employee,
        on_delete=models.CASCADE,
        related_name="documents"
    )
    document_type = models.CharField(max_length=50)
    file = models.FileField(upload_to="documents/")
    uploaded_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = "EmployeeDocument"
        unique_together = ("employee", "document_type")

